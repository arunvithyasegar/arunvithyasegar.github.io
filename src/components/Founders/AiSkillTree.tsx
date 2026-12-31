'use client';

import { useEffect, useState } from 'react';

const key = 'founder-ai-skills-v1';
type Skill = [id: string, name: string, exercise: string];
const root: Skill = [
  'brief',
  'Write a safe AI brief',
  'Choose one founder decision. Give the model a goal, an audience and a format. Use fictional inputs and ask it to flag missing facts. Check that the result separates assumptions from evidence.',
];
const branches: { name: string; skills: Skill[] }[] = [
  {
    name: 'Customer discovery',
    skills: [
      [
        'questions',
        'Draft interview questions',
        'Describe a customer problem. Ask for five questions about the last time it happened. Rewrite any question that suggests an answer.',
      ],
      [
        'themes',
        'Find recurring themes',
        'Give the model three fictional interview notes labelled A, B and C. Ask for themes with a supporting quote and note ID. Check each quote against the original.',
      ],
      [
        'challenge',
        'Challenge the pattern',
        'Ask for two alternative explanations for the strongest theme. Write one follow-up question that would distinguish between them.',
      ],
    ],
  },
  {
    name: 'Product experiments',
    skills: [
      [
        'hypothesis',
        'Frame a hypothesis',
        'Ask the model to turn a customer problem into a prediction about one observable action. Define who takes the action and when.',
      ],
      [
        'prototype',
        'Plan a small prototype',
        'Request a three-screen flow to test the prediction. Remove every step that does not help a user reach the action.',
      ],
      [
        'test',
        'Test edge cases',
        'Ask the model to simulate a first-time user with missing information. Walk through the flow yourself and record the first place the user could get stuck.',
      ],
    ],
  },
  {
    name: 'Business analytics',
    skills: [
      [
        'metric',
        'Define a metric',
        'Ask for an activation rate definition with a numerator, denominator and time window. Check how it handles repeat users.',
      ],
      [
        'audit',
        'Check the calculation',
        'Give the model a fictional cohort of ten users. Three activate and one of those activates twice. Check that it counts unique users and reports 30%.',
      ],
      [
        'report',
        'Write a decision note',
        'Ask for a board update using only the cohort example. Keep one observation, one limitation and one next experiment. Remove any unsupported cause.',
      ],
    ],
  },
];
const skills = [root, ...branches.flatMap((b) => b.skills)];

export default function AiSkillTree() {
  const [done, setDone] = useState<string[]>([]);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(window.localStorage.getItem(key) ?? '[]');
      if (Array.isArray(ids))
        setDone(skills.map(([id]) => id).filter((id) => ids.includes(id)));
    } catch {
      setSaved(false);
    }
  }, []);
  function toggle(id: string) {
    const next = done.includes(id)
      ? done.filter((item) => item !== id)
      : [...done, id];
    setDone(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  function node([id, name, exercise]: Skill) {
    const complete = done.includes(id);
    return (
      <details key={id} className="ai-node" data-complete={complete}>
        <summary>
          <span aria-hidden="true">{complete ? '✓' : '○'}</span> {name}
          <span className="sr-only">{complete ? ' completed' : ''}</span>
        </summary>
        <p>{exercise}</p>
        <label>
          <input
            type="checkbox"
            checked={complete}
            onChange={() => toggle(id)}
          />{' '}
          Mark complete<span className="sr-only"> — {name}</span>
        </label>
      </details>
    );
  }
  return (
    <section
      id="ai-skill-tree"
      className="consulting-section ai-tree"
      aria-labelledby="ai-tree-title"
    >
      <h2 id="ai-tree-title">AI skill tree for founders</h2>
      <p>
        Start with the brief, then choose a branch. Open a skill to try its
        exercise and mark it complete.
      </p>
      <p>
        External learning resource:{' '}
        <a href="https://aiskilltree.xyz/">AI Skill Tree 2027</a> by
        @unicodef1wn. Explore its wider AI learning roadmap, with free lessons,
        projects and a separate progress tracker. It inspired the founder
        exercises below.
      </p>
      <div className="ai-status" aria-live="polite">
        <progress
          aria-label="AI skills completed"
          max={skills.length}
          value={done.length}
        />
        <span>
          {done.length} of {skills.length} complete
        </span>
      </div>
      {node(root)}
      <div className="ai-branches">
        {branches.map((branch) => (
          <div key={branch.name} className="ai-branch">
            <h3>{branch.name}</h3>
            {branch.skills.map(node)}
          </div>
        ))}
      </div>
      <p className="ai-credit">
        {saved
          ? 'Progress stays in this browser.'
          : 'Storage unavailable. Progress may be lost on reload.'}
      </p>
    </section>
  );
}
