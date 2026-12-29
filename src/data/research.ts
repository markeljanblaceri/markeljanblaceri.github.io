// Papers shown on the Research page and on the Home page.
// Add new items at the TOP of each list (newest first). Optional fields: coauthors, series (e.g. a working paper number), abstract, links (label + url).
export type Paper = { title: string; coauthors?: string; series?: string; abstract?: string; links?: { label: string; url: string }[] };

export const workingPapers: Paper[] = [
  {
    title: "Conditional Inflation-at-Risk",
    abstract:
      "This paper introduces Conditional Inflation-at-Risk (CoIaR), a measure of how the tails of the future inflation distribution change when a given economic variable is in a stressed state. The measure attributes inflation tail risk to a specific source and decomposes it into the sensitivity of a given inflation quantile to that source and the risk in the source itself. I apply the framework to the labor market, using labor market tightness as the conditioning variable. Using monthly U.S. data, I find that the labor market is primarily a source of downside inflation risk. A slack labor market lowers the 10th percentile of core inflation one year ahead by about half a percentage point, while a tight labor market leaves the upper tail essentially unchanged. Upside inflation risk is instead driven by inflation persistence and expectations. These results suggest that labor market slack is informative about the risk of undershooting the inflation target, but provides limited warning of upside inflation risk.",
    links: [{ label: "Paper", url: "/Conditional_Inflation_at_Risk.pdf" }],
  },
  {
    title:
      "Geopolitical Disruptions to Russian Oil Supply and the Tails of Euro Area Inflation",
    coauthors: "",
    abstract:
      "How do geopolitical disruptions to Russian oil supply affect the distribution of euro area inflation? Using a recent AI-based index of such disruptions in a quantile factor-augmented VAR for 21 member states, I show that disruptions first raise upside inflation risk and then shift the whole distribution upward. The effects are uneven across member states and larger, in percentage points, where reliance on Russian energy was higher. They are also nonlinear: small disruptions are disinflationary, while large ones, as in 2022, have effects far more than proportional to their size. The disruptions that followed the Russian invasion of Ukraine added about two to three percentage points to euro area inflation at the peak.",
    links: [
      { label: "Paper", url: "/Paper_on_Geopolitical_Russian_Oil_Supply_Disruptions.pdf" },
      { label: "Marco Fanno Working Paper No. 341", url: "https://www.economia.unipd.it/sites/economia.unipd.it/files/20260341.pdf" },
      { label: "Replication files", url: "/Replication_Files_Oil_GPR.zip" },
    ],
  },
];

export const researchNotes: Paper[] = [
  {
    title: "A Monthly Index of U.S. Supply Shocks",
    abstract:
      "This note constructs a monthly index of supply shocks for the United States from January 1960 to December 2025. The index is the monthly counterpart of the quarterly measure of Benigno and Eggertsson (2023), the first principal component of three relative-price proxies. It is estimated with a mixed-frequency dynamic factor model that combines two monthly proxies based on consumer prices with a quarterly proxy based on national-accounts deflators. Positive values correspond to adverse supply shocks.",
    links: [
      { label: "Paper", url: "/A_Monthly_Index_of_US_Supply_Shocks.pdf" },
      { label: "Data", url: "/data/#supply-shocks" },
      { label: "Replication files", url: "/Supply_Shock_Index_Replication.zip" },
    ],
  },
  {
    title: "Fiscal Information in Monetary Surprises",
    coauthors: "",
    abstract:
      "Are informationally robust monetary policy instruments contaminated by the Fed’s view of fiscal policy? Miranda-Agrippino and Ricco (2021) purge high-frequency surprises of the Fed’s macroeconomic forecasts, but note that the instrument would remain contaminated if the Fed also responded to fiscal variables. I test this by adding the Greenbook forecasts of the federal surplus and of the high-employment surplus, extended to 2020, to their information set. The fiscal forecasts do not predict the surprises, the instrument is essentially unchanged, and the responses to a monetary policy shock in a proxy VAR differ little. The Fed’s fiscal outlook leaves no detectable trace in the surprises, and the informationally robust instrument needs no fiscal correction.",
    links: [
      { label: "Paper", url: "/Fiscal_Information_in_Monetary_Surprises.pdf" },
      { label: "Updated IVs", url: "/data/#monetary-policy" },
    ],
  },
];

export const workInProgress: Paper[] = [
  { title: "The Transmission of Geopolitical Oil Supply Disruption News" },
];

// The link labelled "Paper" is used as the link on the title; the other links are shown under it.
export const paperUrl = (p: Paper) => p.links?.find((l) => l.label === "Paper")?.url;
export const otherLinks = (p: Paper) => (p.links ?? []).filter((l) => l.label !== "Paper");
