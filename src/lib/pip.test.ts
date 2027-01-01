import assert from "node:assert/strict";
import { test } from "node:test";
import { pip, profile, projects } from "../data/portfolio.ts";
import { answerQuestion, type Topic } from "./pip.ts";

const wordings: Partial<Record<Topic, string[]>> = {
  greeting: ["Hi", "hello pip!"],
  thanks: ["thanks", "Thank you so much"],
  pip: ["Who are you?", "Are you an AI?", "what's your name", "is this chat private"],
  about: ["Who is Dhruti?", "Tell me about Dhruti", "Tell me about yourself", "Why should I hire Dhruti?", "What does Dhruti do?"],
  skills: ["What are Dhruti's skills?", "tech stack?", "Which technologies does she know"],
  skill: ["Does Dhruti know React?", "experience with next.js?", "have you used MongoDB", "Can they do TypeScript", "any Angular?"],
  unlisted: ["Does Dhruti know Python?", "React Native?", "do you use C#", "any .NET work?", "Laravel?"],
  projects: ["What has Dhruti built?", "show me your projects", "Can I see the portfolio?", "number of projects", "any esports work?", "SaaS", "any accounting work?", "restaurant websites"],
  project: ["Tell me about 1st Energy", "what is convo", "RebateM8?", "local hands", "PMX", "Credix", "Crediks", "what is vaghar", "Pradip"],
  company: ["What did Dhruti do at Terminal Trend?", "tell me about software co", "Third Rock Techkno", "marketing work", "When did Dhruti join Software Co?"],
  experience: ["How many years of experience does Dhruti have?", "How much experience does Dhruti have?", "Where does Dhruti work now?", "previous jobs", "where did you work before"],
  education: ["Where did Dhruti study?", "what degree", "which college?", "qualifications"],
  award: ["Any awards?", "achievements", "employee of the month"],
  services: ["What services do you offer?", "What can Dhruti do for me?", "how can you help", "can you build a dashboard"],
  process: ["How does Dhruti work?", "what is your process", "workflow"],
  contact: ["How do I contact Dhruti?", "email id", "I want to hire Dhruti", "linkedin", "phone number", "how do we get started"],
  location: ["Where is Dhruti based?", "where do you live", "which city"],
  cv: ["Can I download the CV?", "resume", "what is that scroll?"],
  backend: ["Does Dhruti do backend?", "can you build APIs"],
  realtime: ["Can you add real-time features?", "live chat"],
  countries: ["Worked with Australian clients?", "other countries"],
  site: ["What can I try on this site?", "how was this website made"],
  private: [
    "What is the salary expectation?", "notice period", "How old is Dhruti?", "Is Dhruti available?",
    "hourly rate", "can Dhruti work remotely", "Is Dhruti married?", "salary at Software Co", "Are you looking for a job?",
    "How much does Dhruti earn?", "how much would a website be", "When can Dhruti join?", "can you join us", "joining date",
  ],
  unknown: ["What's the weather?", "tell me a joke", "asdfgh", "", "???", "Can Dhruti cook?"],
};

for (const [topic, questions] of Object.entries(wordings)) {
  test(`${topic} wordings`, () => {
    for (const question of questions) assert.equal(answerQuestion(question).topic, topic, question);
  });
}

test("every quick question has a real answer", () => {
  for (const question of pip.questions) assert.ok(!["unknown", "private"].includes(answerQuestion(question).topic), question);
});

test("each project name gives that project and its link", () => {
  for (const project of projects) {
    const answer = answerQuestion(`What is ${project.name}?`);
    assert.ok(answer.text.includes(project.summary), project.name);
    assert.equal(answer.link?.href, project.url ?? "#projects");
  }
});

test("a skill answer names the projects that used it", () => {
  const { text } = answerQuestion("Does Dhruti know Zustand?");
  assert.ok(text.includes("Convo") && !text.includes("PMX"));
});

test("skills from the newer projects name those projects", () => {
  assert.match(answerQuestion("Does Dhruti know PHP?").text, /Vaghaar, Pradip Sweets/);
  assert.match(answerQuestion("Express?").text, /Credix, Local Hands/);
  assert.match(answerQuestion("Redux?").text, /Credix.*PMX/);
});

test("a skill missing from the profile is never claimed", () => {
  const { text } = answerQuestion("Do you know React and Python?");
  assert.match(text, /React: /);
  assert.match(text, /Python isn't on Dhruti's profile/);
  assert.doesNotMatch(answerQuestion("React Native").text, /React: /);
});

test("private and unknown questions point to the contact form", () => {
  for (const question of ["salary?", "tell me a joke"]) assert.equal(answerQuestion(question).link?.href, "#contact");
});

test("the contact answer has the email address", () => {
  assert.ok(answerQuestion("contact").text.includes(profile.email));
});
