import { Body, Container, Head, Hr, Html, Link, Preview, Section, Text } from "@react-email/components";
import { site } from "@/content/site";

/**
 * Brand email shell (Brand Book §20): 600px body, 32px inner padding,
 * ink header band 120px with the wordmark as live text, off-white footer
 * with the introducer disclosure, company number and privacy link.
 */
export const colors = { ink: "#141414", offWhite: "#F3F0E8", lime: "#D4FF3A", stone: "#BDB6A8", slate: "#2B2E34" };
const display = "'Archivo', 'Arial Black', Arial, Helvetica, sans-serif";
const body = "'Inter', Arial, Helvetica, sans-serif";
export const mono = "'JetBrains Mono', 'Courier New', monospace";

export function EmailLayout({ preview, children }: { preview: string; children: React.ReactNode }) {
  return (
    <Html lang="en-GB">
      <Head />
      <Preview>{preview}</Preview>
      <Body style={{ margin: 0, backgroundColor: "#E9E5DB", fontFamily: body, color: colors.ink }}>
        <Container style={{ width: "100%", maxWidth: 600, margin: "0 auto", backgroundColor: "#FFFFFF" }}>
          <Section style={{ backgroundColor: colors.ink, height: 120, padding: "0 32px" }}>
            <Text style={{ margin: "44px 0 0", fontFamily: display, fontSize: 28, letterSpacing: "-0.5px", color: colors.offWhite, lineHeight: "32px" }}>
              The<span style={{ fontWeight: 900, color: colors.lime }}>BIG</span>Borrow
            </Text>
          </Section>
          <Section style={{ padding: "32px" }}>{children}</Section>
          <Section style={{ backgroundColor: colors.offWhite, padding: "24px 32px" }}>
            <Text style={{ margin: 0, fontSize: 13, lineHeight: "20px", fontWeight: 600, color: colors.ink }}>{site.disclosure}</Text>
            <Hr style={{ borderColor: "#D8D2C4", margin: "16px 0" }} />
            <Text style={{ margin: 0, fontSize: 12, lineHeight: "18px", color: "#4A4740" }}>
              {site.legalName}. Registered in {site.company.registeredIn}, company no. {site.company.number}. Registered office:{" "}
              {site.company.registeredAddress}.
            </Text>
            <Text style={{ margin: "8px 0 0", fontSize: 12, lineHeight: "18px", color: "#4A4740" }}>
              <Link href={`${site.url}/legal/privacy`} style={{ color: colors.ink, textDecoration: "underline" }}>
                Privacy notice
              </Link>{" "}
              ·{" "}
              <Link href={site.url} style={{ color: colors.ink, textDecoration: "underline" }}>
                thebigborrow.com
              </Link>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export const h1 = {
  margin: "0 0 16px",
  fontFamily: display,
  fontSize: 26,
  lineHeight: "30px",
  fontWeight: 900,
  textTransform: "uppercase" as const,
  letterSpacing: "-0.3px",
  color: colors.ink,
};
export const p = { margin: "0 0 16px", fontSize: 15, lineHeight: "24px", color: "#26241F" };
export const button = {
  display: "inline-block",
  backgroundColor: colors.lime,
  color: colors.ink,
  fontFamily: display,
  fontWeight: 800,
  fontSize: 13,
  letterSpacing: "0.6px",
  textTransform: "uppercase" as const,
  textDecoration: "none",
  padding: "14px 22px",
};
