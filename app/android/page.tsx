import { Shot, StoreButton } from "@/components/ui";
import { Waitlist } from "@/components/Waitlist";
import { og } from "@/lib/site";

export const metadata = og(
  "Ringwise for Android: join the waitlist",
  "Ringwise, the boxing training app that counts every punch with your phone's camera, is coming to Android. Join the waitlist and we'll email you on launch day.",
  "/android/",
);

export default function Android() {
  return (
    <section className="hero">
      <div className="wrap">
        <div>
          <span className="kicker">Coming to Android</span>
          <h1 className="display h1">
            Ringwise is coming to <span className="accent">Android</span>
          </h1>
          <p className="lede" style={{ marginTop: 24 }}>
            The boxing coach that names and counts every jab, cross, hook and uppercut is on its way to Google Play.
            Leave your email and we&apos;ll tell you the day it launches.
          </p>
          <Waitlist />
          <p className="note">One email on launch day. No spam, and you can ask us to remove you any time.</p>
          <p className="note" style={{ marginTop: 28 }}>Have an iPhone too?</p>
          <div style={{ marginTop: 10 }}><StoreButton ghost /></div>
        </div>
        <Shot src="/img/shots/live_real.jpg" alt="Ringwise counting punches live during a shadow boxing round" priority />
      </div>
    </section>
  );
}
