import Link from "next/link";
import Image from "next/image";
import { DM_Serif_Display, DM_Sans } from "next/font/google";

const dmSerifDisplay = DM_Serif_Display({ subsets: ["latin"], weight: ["400"] });
const dmSans = DM_Sans({ subsets: ["latin"], weight: ["400"] });

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-black text-white flex items-center justify-center">
      {/* Responsive mobile canvas: fills viewport on small screens, locks to 390x844 on sm+ */}
      <div className="relative w-full h-[100dvh] sm:w-[390px] sm:h-[844px]">
        {/* Background */}
        <Image src="/back.png" alt="Background" fill priority className="object-cover" />

        {/* Logo */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[190px] flex flex-col items-center">
          <Image src="/logo.svg" alt="BARRIOSVIRGUEZ AI" width={180} height={180} />
        </div>

        {/* Main Heading */}
        <h1
          className={`${dmSerifDisplay.className} absolute`}
          style={{
            width: 341,
            height: 166,
            left: 29,
            top: 332,
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: 40,
            lineHeight: "55px",
            textAlign: "center",
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
          }}
        >
          Duluth Personal Injury Lawyer
        </h1>

        {/* Sub-heading */}
        <p
          className={`${dmSans.className} absolute`}
          style={{
            width: 341,
            height: 166,
            left: 35,
            top: 446,
            fontStyle: "normal",
            fontWeight: 400,
            fontSize: 20,
            lineHeight: "26px",
            textAlign: "center",
            letterSpacing: "-0.04em",
            color: "#FFFFFF",
          }}
        >
          One of the Fastest Growing Law Firms in Georgia!
        </p>

        {/* CTA Button group */}
        <Link
          href="/intake"
          className="absolute"
          style={{ width: 223, height: 60, left: 88, top: 582 }}
        >
          <div
            className="w-full h-full rounded-[12.819px] flex items-center justify-center shadow-[0px_4.273px_12.819px_-4.273px_#789DF6] relative"
            style={{
              background:
                "radial-gradient(93.48% 93.48% at -5.43% 10.87%, #1E170D 0%, #D7A75B 100%)",
            }}
          >
            <span
              className="text-white"
              style={{
                fontFamily: "Geist, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 15,
                lineHeight: "100%",
                letterSpacing: "-0.04em",
                textAlign: "center",
              }}
            >
              GET FREE CASE EVALUATION
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
