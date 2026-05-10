import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { POSTS, getPost } from "@/content/blog";
import { formatDate } from "@/lib/utils";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return { title: "Journal" };
  return {
    title: p.title,
    description: p.excerpt,
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const idx = POSTS.findIndex((p) => p.slug === post.slug);
  const next = POSTS[(idx + 1) % POSTS.length];

  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 60px)" }}>
        <div className="container">
          <Link
            href="/blog"
            className="row"
            style={{ color: "var(--ink-mute)", gap: 8, marginBottom: 24 }}
          >
            <Icon name="arrow-right" size={14} style={{ transform: "rotate(180deg)" }} />
            All essays
          </Link>
          <div className="row" style={{ gap: 10, marginBottom: 16 }}>
            {post.tags.map((t) => (
              <GlassTag key={t}>{t}</GlassTag>
            ))}
          </div>
          <AnimatedText as="h1" text={[post.title]} className="ink-text" />
          <div
            className="row"
            style={{
              marginTop: 18,
              color: "var(--ink-mute)",
              fontFamily: "var(--f-mono)",
              fontSize: 13,
              letterSpacing: "0.1em",
            }}
          >
            <span>{formatDate(post.date)}</span>
            <span>·</span>
            <span>{post.readingTime}</span>
            <span>·</span>
            <span>Sam Studio</span>
          </div>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 760 }}>
          <GlassCard variant="strong" style={{ padding: "clamp(28px, 4vw, 56px)" }}>
            <div className="stack" style={{ gap: 22 }}>
              <p
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(1.3rem, 2vw, 1.6rem)",
                  lineHeight: 1.45,
                  color: "var(--ink)",
                  letterSpacing: "-0.01em",
                }}
              >
                {post.excerpt}
              </p>
              <div className="hair" />
              <Prose slug={post.slug} />
            </div>
          </GlassCard>
        </div>
      </section>

      <section>
        <div className="container">
          <Link href={`/blog/${next.slug}`}>
            <GlassCard variant="floating" style={{ padding: "clamp(24px, 3vw, 40px)" }}>
              <div
                className="row"
                style={{
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: 16,
                }}
              >
                <div>
                  <div className="eyebrow">Next essay</div>
                  <h3
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "clamp(1.6rem, 2.4vw, 2.2rem)",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                      marginTop: 6,
                    }}
                  >
                    {next.title}
                  </h3>
                </div>
                <span className="btn btn-primary" style={{ pointerEvents: "none" }}>
                  Continue <Icon name="arrow-right" size={16} />
                </span>
              </div>
            </GlassCard>
          </Link>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}

/** A self-contained inline "article" so no MDX pipeline is needed. */
function Prose({ slug }: { slug: string }) {
  const style: React.CSSProperties = {
    color: "var(--ink-soft)",
    fontSize: "1rem",
    lineHeight: 1.8,
  };
  const h: React.CSSProperties = {
    fontFamily: "var(--f-display)",
    fontSize: "clamp(1.6rem, 2.2vw, 2rem)",
    letterSpacing: "-0.02em",
    lineHeight: 1.15,
    color: "var(--ink)",
    marginTop: 20,
  };

  switch (slug) {
    case "liquid-glass-manifesto":
      return (
        <div style={style}>
          <p>
            Interfaces spent a decade pretending to be flat. The screens got
            brighter, the grids got tighter, and somewhere along the way we
            forgot that <em>surfaces can have weather</em>.
          </p>
          <h3 style={h}>1. A surface is a medium, not a canvas.</h3>
          <p>
            Liquid Glass begins with a simple claim: the screen is not paper.
            It's a volume. A product made of glass has depth, reflection, and
            mass — and those properties should carry meaning.
          </p>
          <h3 style={h}>2. Depth is hierarchy.</h3>
          <p>
            Blur earns its place only when it reveals structure. A pane in
            front is a pane with more weight. A pane behind is a context.
            Stop using frost as decoration.
          </p>
          <h3 style={h}>3. Motion is memory.</h3>
          <p>
            Every transition is a sentence that tells the user where they came
            from and where they're going. Spend your craft budget here before
            anywhere else.
          </p>
          <h3 style={h}>4. Restraint is a feature.</h3>
          <p>
            The hardest thing about Liquid Glass is not adding. A single
            highlight, well-placed, outperforms five gradients shouting over
            each other.
          </p>
        </div>
      );
    case "motion-is-grammar":
      return (
        <div style={style}>
          <p>
            A good transition reads like a good sentence. It has a subject, a
            verb, and a cadence. It ends exactly when it should.
          </p>
          <h3 style={h}>Edit motion like prose.</h3>
          <p>
            Read the transition out loud. If it stutters, shorten it. If it
            rushes, give it room. The ear is a better critic than the eye.
          </p>
          <h3 style={h}>Anchor the beginning and the end.</h3>
          <p>
            The middle of a transition is negotiable. The first and last frames
            are not. Treat them like punctuation.
          </p>
          <h3 style={h}>Use fewer animations.</h3>
          <p>
            A great app has three kinds of motion. Five is too many. Seven is
            noise. The restraint is the style.
          </p>
        </div>
      );
    default:
      return (
        <div style={style}>
          <p>
            A shorter note: not every essay needs to be long. This one trusts
            you to hold the thought on your own.
          </p>
          <h3 style={h}>On craft.</h3>
          <p>
            The quietest details are the ones users remember. Turn the volume
            down on the loud moves and turn it up on the quiet ones.
          </p>
          <h3 style={h}>On shipping.</h3>
          <p>
            A thing in the world is worth ten things in a Figma file. Ship at
            0.2. Ship again at 0.3. Keep the studio lights on.
          </p>
        </div>
      );
  }
}
