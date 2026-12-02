import type { Metadata } from "next";
import Link from "next/link";
import styles from "../thoughts.module.css";

export const metadata: Metadata = {
  title: "The Seriousness of Now — Shrey Jain",
  description: "On AI, the pace of change, and what we value in each other.",
  alternates: { canonical: "https://jainshrey.com/thoughts/the-seriousness-of-now" },
};

export default function TheSeriousnessOfNow() {
  return (
    <main className="page-shell">
      <article className={`content-haze ${styles.article}`} aria-labelledby="post-title">
        <header className={styles.header}>
          <Link href="/thoughts" className={styles.back}>Thoughts</Link>
          <h1 id="post-title" className={styles.title}>The Seriousness of Now</h1>
        </header>
        <div className={styles.body}>
          <p>It’s difficult to convince someone of the impact of something simply by describing its effects. But if you give someone the facts and forces at play, and allow them to reach their own conclusion, the conclusion becomes theirs. Consensus is derived, not declared.</p>
          <p>We have largely failed to create a collective understanding of how artificial intelligence should and will change society. Most people encounter clickbaity headlines or low-quality rage bait and arrive at conclusions with limited information. But skepticism isn’t always a lack of understanding. There are real questions about reliability, jobs, and who will benefit that enthusiasm alone won’t answer.</p>
          <p>This moment matters not just because we are developing a potentially transformative technology, but because doing so demands two things we are historically bad at: changing and working together. We can’t coordinate around something we haven’t learned how to use.</p>
          <h2>We Keep Finding New Problems</h2>
          <p>I have a sneaking suspicion that the capacity for human problems is functionally infinite. A few friends recently visited my apartment for the first time. They marveled at the existence of an elevator in my building. When we left, we took the elevator back down to the first floor, and they, rightfully, complained about its sluggishness.</p>
          <p>From marvel to dissatisfaction in less than two full rides.</p>
          <p>This happens across an ever-expanding set of human experiences. We have a problem, experience a solution, recalibrate our expectations, and become dissatisfied again. A former manager first explained this phenomenon to me in relation to compensation, and I thought it was such a strange bug in our psyche: this stubborn dissatisfaction in the face of improving circumstances.</p>
          <p>But lately, I’ve wondered if it’s a bug at all. Could it be a feature that propels our advancement and creates happier, more fulfilling lives for ourselves and our successors?</p>
          <p>We have organized much of our society around solving problems. If the capacity for human problems is functionally infinite, then perhaps the opportunities to create value are too.</p>
          <p>AI will accelerate our ability to solve problems. We may use it to eliminate entire classes of problems, leaving us to focus on harder challenges. These problems will require more than an answer. They will require human action in the world, which takes time.</p>
          <p>We will still need humans; we just need to set our sights higher. But new problems don’t automatically create new opportunities for everyone whose work changes. The transition matters just as much as where we eventually arrive.</p>
          <h2>Our Understanding Has to Keep Moving</h2>
          <p>The fundamental dynamic of this moment is how much faster AI is being developed than humans can adapt. It’s perhaps the most lopsided race since the tortoise and the hare, except the hare isn’t stopping for a nap.</p>
          <p>Pride is a human behavior, but so is awe, and I’ve been feeling more of the latter while working with recent models. Perhaps broad perception is still shaped by the shortcomings of previous generations, but at a certain point, underestimating what today’s models can do becomes a hindrance.</p>
          <p>It’s hard. As we spend more time using AI, we develop theories about it and try to understand how it can be shaped into products or used directly to complete work. Yet AI keeps changing, forcing us to reexamine those theories and understandings.</p>
          <p>We should get used to rebuilding our understanding, again and again, as capability evolves. That doesn’t mean trusting every impressive result. It means testing our assumptions against the work itself, rather than holding on to what did or didn’t work six months ago.</p>
          <h2>The Pace Keeps Picking Up</h2>
          <p>Even if adoption lags progress, AI is still spreading. As more individuals and companies adopt it, they are finding ways to complete work faster. In software, agentic AI has had a dual effect: it is changing both what software companies build and how they build it.</p>
          <p>Navigating an industry where product direction is ambiguous and the means of production are changing is, at times, suffering.</p>
          <p>With agents, custom code can be written on demand for many kinds of knowledge work. We have personal software: complex, boutique software that’s sometimes used just once. Of course the software industry adopted agents early. It’s composed of people who understand the benefits of code and are well versed in its application.</p>
          <p>And while adoption might lag in other industries, I expect the pace to keep accelerating.</p>
          <p>But completing more work isn’t the same as improving our lives. If someone finishes their work faster, do they get more time back, or just more work? Who benefits from that productivity matters as much as the productivity itself.</p>
          <h2>What Makes Us Valuable?</h2>
          <p>Since the dawn of society, scarcity has shaped our relationships with one another. Over time, we have developed a value system strongly dominated by a person’s economic contributions to society. One of the most common questions we ask children is, “What are you going to do when you grow up?”</p>
          <p>Increasingly powerful AI has the potential to reduce some forms of scarcity. As machines take on more production, a value system built around human economic contribution may make less and less sense.</p>
          <p>There are certainly other variables in the equation of self-worth. Compassion, kindness, integrity, creativity, generosity, and many more. But none are quite as easy to measure as economic contribution.</p>
          <p>We need to have this conversation now, before the ground shifts under us. What do we value in each other beyond our material contributions? And how do we make that value visible?</p>
          <h2>We Still Want Each Other</h2>
          <p>A popular conception is that increasingly powerful machines will melt away demand for human creation. This overlooks the difference between utility and origin. Sometimes we value a work not just for what it is, but for who made it.</p>
          <p>Sure, for certain kinds of technical production, we will stop caring whether a human did the work. But there are domains where people simply want participation from other people. We look to others to hear their stories, compare them with our own experiences, and admire their epic feats of existence. We even built vast digital social networks to view images and videos of each other’s lives and read each other’s thoughts.</p>
          <p>That doesn’t guarantee every kind of human work will remain economically valuable. But economic value isn’t the only reason we create things or care about what others create.</p>
          <p>Beyond fascination, we need representation. Humanity will have to make consequential decisions, and trustworthy people who represent our collective interests must be there to make them.</p>
          <p>Even as artificial intelligence evolves, we will want humans to participate. We will need them, too, to make sure we retain our stake in shaping the future.</p>
          <h2>Say What You Hope For</h2>
          <p>There is power in words. The narratives we tell—about what AI can do, whether it can be developed safely, and how it will change our lives—will help shape how it all unfolds.</p>
          <p>We should strive to articulate how we want AI to lift society. Not just how much more we want to produce, but what we want that productivity to make possible.</p>
          <p>You may share some of my views and disagree with others, but whatever you think, it’s important to say it. While I’d certainly like to shape AI around my own ideals, I recognize the necessity of a wide range of contributions.</p>
          <p>We are all responsible for participating, through voice and action, in what happens next.</p>
        </div>
      </article>
    </main>
  );
}
