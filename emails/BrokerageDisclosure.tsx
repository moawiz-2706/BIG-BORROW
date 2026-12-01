import { Link, Section, Text } from "@react-email/components";
import { EmailLayout, button, h1, mono, p } from "./EmailLayout";
import { site } from "@/content/site";

/**
 * Disclosure before introduction (compliance rule 8).
 * Sent manually by the team (see README › Disclosure step) BEFORE any data is
 * transferred to a brokerage. All bracketed wording: [CLIENT TO CONFIRM].
 */
export default function BrokerageDisclosure({
  firstName = "[FIRST NAME]",
  reference = "TBB-00000",
  brokerageName = "[BROKERAGE NAME — CLIENT TO CONFIRM]",
  brokerageDetails = "[BROKERAGE REGISTERED NAME, COMPANY NO. AND REGULATORY STATUS — CLIENT TO CONFIRM]",
  remuneration = "[REFERRAL REMUNERATION WORDING, INCLUDING HOW THE FEE IS CALCULATED — CLIENT TO CONFIRM]",
  dataSharing = "[DATA-SHARING BASIS AND WHAT IS SHARED — LEGAL WORDING TO BE SUPPLIED]",
  confirmUrl = `${site.url}/contact`,
}: {
  firstName?: string;
  reference?: string;
  brokerageName?: string;
  brokerageDetails?: string;
  remuneration?: string;
  dataSharing?: string;
  confirmUrl?: string;
}) {
  return (
    <EmailLayout preview={`Before we introduce you: who, and how we're paid. Reference ${reference}.`}>
      <Text style={h1}>Before we introduce you</Text>
      <Text style={p}>Hello {firstName},</Text>
      <Text style={p}>
        We&apos;ve reviewed your enquiry (<span style={{ fontFamily: mono }}>{reference}</span>) and think it suits a specialist
        commercial finance brokerage. Before we share anything, here&apos;s exactly who, how we&apos;re paid and what happens to
        your data.
      </Text>
      <Section style={{ borderTop: "1px solid #E2DDD1", paddingTop: 12 }}>
        <Text style={{ ...p, marginBottom: 4 }}>
          <strong>The brokerage</strong>
        </Text>
        <Text style={p}>
          {brokerageName}
          <br />
          {brokerageDetails}
        </Text>
        <Text style={{ ...p, marginBottom: 4 }}>
          <strong>How we&apos;re paid</strong>
        </Text>
        <Text style={p}>{remuneration}</Text>
        <Text style={{ ...p, marginBottom: 4 }}>
          <strong>Your data</strong>
        </Text>
        <Text style={p}>{dataSharing}</Text>
      </Section>
      <Text style={p}>
        You don&apos;t have to proceed. If you&apos;d rather we didn&apos;t make this introduction, just tell us and we won&apos;t
        share your details.
      </Text>
      <Section style={{ margin: "8px 0 24px" }}>
        <Link href={confirmUrl} style={button}>
          [CONFIRM INTRODUCTION — CLIENT TO CONFIRM MECHANISM] →
        </Link>
      </Section>
    </EmailLayout>
  );
}
