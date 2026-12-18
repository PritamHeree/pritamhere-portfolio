import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

import { getActiveSocials, profile } from "../src/data/profile.ts";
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
  assert.equal(profile.brandStatement, "CALM IN CHAOS");
  assert.equal(profile.brandStatement.endsWith("."), false);
  assert.match(profile.title, /AI & ML Engineer/);
  assert.doesNotMatch(profile.title, /AI\/ML|AL\/ML/);
  assert.equal(
    profile.supportingStatement,
    "A quiet mind. A steady smile. An unstoppable spirit."
  );
  assert.equal(profile.location, "Dhaka, Bangladesh");
  assert.ok(fs.existsSync(path.join(process.cwd(), "public", profile.photo.src)));
  assert.ok(
    fs.existsSync(path.join(process.cwd(), "public", profile.photo.neutralSrc))
  );

  assert.equal(profile.instagramUrl, "");
  assert.equal(
    getActiveSocials().some((s) => s.type === "instagram"),
    false,
    "Optional Instagram link must stay hidden while instagramUrl is empty"
  );
  const pdfPath = path.join(process.cwd(), "public", profile.resume.href);
  assert.ok(fs.existsSync(pdfPath));
  const pdfText = fs.readFileSync(pdfPath, "latin1");
  assert.match(pdfText, /Aspiring AI & ML Engineer/);
  assert.match(pdfText, /Live Next\.js digital keepsakes/);
  assert.equal(
    /\[Editable|Replace public\/resume|Custom domain configured/i.test(pdfText),
    false,
    "Resume PDF must not contain raw [Editable], developer notes, or outdated Urochithi copy"
  );
});

test("viewer lenses, projects, and research artwork files exist on disk", () => {
  assert.deepEqual(
    viewerProfiles.map((p) => p.name),
    ["Pritam", "Recruiter", "Engineer", "Explorer"]
  );
  for (const obsolete of [
    "public/images/art/lens-aiml.jpg",
    "public/images/art/project-urochithi.jpg",
    "public/images/art/calm-sanctuary.jpg",
    "public/images/art/lens-recruiter.jpg",
    "public/images/art/lens-engineer.jpg",
  ]) {
    assert.equal(
      fs.existsSync(path.join(process.cwd(), obsolete)),
      false,
      `Obsolete asset must be removed: ${obsolete}`
    );
  }
  for (const foodImg of [
    "public/images/projects/khudalagse-burger.jpg",
    "public/images/projects/khudalagse-margherita.jpg",
    "public/images/projects/khudalagse-garlic-bread.jpg",
  ]) {
    assert.ok(
      fs.existsSync(path.join(process.cwd(), foodImg)),
      `Missing KhudaLagse? food photo on disk: ${foodImg}`
    );
  }
  for (const epImg of [
    "public/images/art/ep-pilot.jpg",
    "public/images/art/ep-research.jpg",
    "public/images/art/ep-picks.jpg",
    "public/images/art/ep-skills.jpg",
    "public/images/art/ep-journey.jpg",
    "public/images/art/ep-dossier.jpg",
    "public/images/art/research-xai-v2.jpg",
    "public/images/art/research-rag-v2.jpg",
  ]) {
    assert.ok(
      fs.existsSync(path.join(process.cwd(), epImg)),
      `Missing episode/research artwork on disk: ${epImg}`
    );
  }
  for (const viewer of viewerProfiles) {
    assert.ok(
      fs.existsSync(path.join(process.cwd(), "public", viewer.imageSrc)),
      `Missing viewer lens image on disk: ${viewer.imageSrc}`
    );
  }
  for (const proj of projects) {
    if (proj.screenshot?.src) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), "public", proj.screenshot.src)),
        `Missing project screenshot on disk: ${proj.screenshot.src}`
      );
    }
    if (proj.coverImage?.src) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), "public", proj.coverImage.src)),
        `Missing project cover image on disk: ${proj.coverImage.src}`
      );
    }
  }
  for (const study of researchStudies) {
    if (study.coverImage?.src) {
      assert.ok(
        fs.existsSync(path.join(process.cwd(), "public", study.coverImage.src)),
        `Missing research cover image on disk: ${study.coverImage.src}`
      );
    }
  }
});

test("featured project is Urochithi.me and copy contains no raw bracket placeholders or backticks", () => {
  assert.equal(featuredProject.slug, "urochithi-me");
  assert.equal(featuredProject.title, "Urochithi.me");
  assert.equal(featuredProject.isPendingRelease, false);
  assert.equal(featuredProject.liveUrl, "https://urochithi.me");
  assert.ok(featuredProject.screenshot?.src);
  assert.ok(
    fs.existsSync(
      path.join(process.cwd(), "public", featuredProject.screenshot.src)
    )
  );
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
  assert.equal(
    /`/.test(publicJson),
    false,
    "Public copy should not contain raw Markdown backticks"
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
  assert.equal(viewerProfiles[0].name, "Pritam");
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
    message: "Would love to discuss an AI & ML engineering collaboration.",
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.name, "Alex Rivera");
    assert.equal(valid.data.subject, "Collaboration Injected");
  }
});
