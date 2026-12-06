import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "A first look at Hanzo Dev | Joseph Akujieze",
};

export default function Blog() {
  return (
    <main>
      <article>
        <p className="kind">December 2026 · Blog</p>
<h1>A first look at Hanzo Dev</h1>
<p className="role">What I found in the docs, and what I want to test</p>
<p>I haven't used Hanzo Dev yet. This post is a first look based on its public documentation, not a review.</p>
<h2>What it is</h2>
<p>Hanzo Dev is Hanzo's coding agent. A coding agent works on your repository: you describe a task, and it can read the code, make changes and run checks. You still review the result.</p>
<p>The project's <a href="https://github.com/hanzoai/dev" target="_blank" rel="noopener">GitHub page</a> now describes it as one place to run coding agents across desktop, web, mobile and cloud, including other agents such as Claude Code, Codex and Cursor.</p>
<h2>Getting started</h2>
<p>For the terminal, the documented route is the Hanzo CLI:</p>
<pre><code>{"npm i -g hanzo\nhanzo dev"}</code></pre>
<h2>Why it interests me</h2>
<p>I already use AI-assisted development, and my projects involve work where mistakes matter, such as payments and order processing.</p>
<h2>What I want to test</h2>
<ul><li>Can it follow the structure of an existing Express backend?</li>
<li>Can it write useful tests for a Paystack payment flow, including failed payments?</li>
<li>Are its changes small and clear enough to review with confidence?</li>
<li>How easy is setup on an everyday laptop and connection?</li></ul>
<p>I'd try these on a copy of a project, with test keys only. Once I have, I'll write a follow-up with what worked and what didn't.</p>
<p><Link href="/">← Back home</Link></p>
      </article>
    </main>
  );
}
