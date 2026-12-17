import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { profile } from "../src/data/profile.ts";
import { projects, featuredProject } from "../src/data/projects.ts";
import { skillCategories } from "../src/data/skills.ts";
import { researchInterests, researchStudies } from "../src/data/research.ts";
import {
  viewerProfiles,
  seriesSeasons,
  topPicks,
  introSlides,
} from "../src/data/series.ts";
import { educationRecord, experienceItems } from "../src/data/experience.ts";
import { achievements } from "../src/data/achievements.ts";
import { blogPosts, publishedBlogPosts } from "../src/data/blog.ts";
import { validateContactPayload } from "../src/lib/contactValidation.ts";

test("profile data matches verified identity and assets exist on disk", () => {
  assert.equal(profile.fullName, "Debabrata Pritam");
  assert.equal(profile.fullName.endsWith("."), false);
  assert.equal(profile.brandStatement, "CALM IN CHAOS.");
  assert.equal(
    profile.supportingStatement,
    "A quiet mind. A steady smile. An unstoppable spirit."
  );
  assert.equal(profile.location, "Dhaka, Bangladesh");
  assert.ok(fs.existsSync(path.join(process.cwd(), "public", profile.photo.src)));
  assert.ok(
    fs.existsSync(path.join(process.cwd(), "public", profile.photo.neutralSrc))
  );
  const pdfPath = path.join(process.cwd(), "public", profile.resume.href);
  assert.ok(fs.existsSync(pdfPath));
  const pdfText = fs.readFileSync(pdfPath, "latin1");
  assert.equal(
    /\[Editable|Replace public\/resume/i.test(pdfText),
    false,
    "Resume PDF must not contain raw [Editable] or replacement developer notes"
  );
});

test("featured project is Urochithi.me and no raw developer bracket placeholders leak", () => {
  assert.equal(featuredProject.slug, "urochithi-me");
  assert.equal(featuredProject.title, "Urochithi.me");
  assert.ok(projects.length >= 1);

  const publicJson = JSON.stringify({
    profile,
    projects,
    skillCategories,
    researchInterests,
    researchStudies,
    educationRecord,
    experienceItems,
    achievements,
    publishedBlogPosts,
  });

  assert.equal(
    /\[Editable|\[ADD VERIFIED|\[Add Verified/i.test(publicJson),
    false,
    "Public data should not expose raw [Editable] or [ADD VERIFIED] bracket markers"
  );
});

test("research studies avoid claiming peer-reviewed publication acceptance", () => {
  assert.ok(researchInterests.length >= 6);
  assert.ok(researchStudies.length >= 2);
  for (const study of researchStudies) {
    assert.equal(
      /\b(published in|accepted at|ieee|neurips|icml|cvpr)\b/i.test(
        study.currentStatus
      ),
      false
    );
  }
});

test("series configuration uses verified projects without fabricated claims", () => {
  assert.ok(viewerProfiles.length >= 4);
  assert.ok(seriesSeasons.length >= 3);
  assert.ok(topPicks.length >= 6);
  assert.ok(introSlides.length >= 4);
  const seriesJson = JSON.stringify({
    viewerProfiles,
    seriesSeasons,
    topPicks,
    introSlides,
  });
  assert.equal(/\[Editable|\[ADD|Sushmita/i.test(seriesJson), false);
});

test("unpublished blog drafts remain private and never leak into publishedBlogPosts", () => {
  assert.ok(blogPosts.some((p) => p.published === false));
  assert.equal(
    publishedBlogPosts.every((p) => p.published === true),
    true
  );
});

test("contact payload validation enforces bounds, email format, and header sanitization", () => {
  const shortName = validateContactPayload({
    name: "A",
    email: "test@example.com",
    subject: "Hello",
    message: "This is a valid message body.",
  });
  assert.equal(shortName.ok, false);

  const badEmail = validateContactPayload({
    name: "Recruiter",
    email: "not-an-email",
    subject: "Hello",
    message: "This is a valid message body.",
  });
  assert.equal(badEmail.ok, false);

  const shortMsg = validateContactPayload({
    name: "Recruiter",
    email: "recruiter@example.com",
    subject: "Hello",
    message: "Short",
  });
  assert.equal(shortMsg.ok, false);

  const valid = validateContactPayload({
    name: "  Alex Rivera ",
    email: "alex@example.com",
    subject: "Collaboration\r\nInjected",
    message: "Would love to discuss an AI/ML engineering collaboration.",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.name, "Alex Rivera");
    assert.equal(valid.data.subject, "Collaboration Injected");
  }
});
