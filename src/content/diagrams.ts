export type DiagramStep = { title: string; short: string; text: string; chips?: string[] };

export type DiagramId = "event-pipeline" | "picknick-index" | "picknick-search";

export const diagrams: Record<DiagramId, DiagramStep[]> = {
  "event-pipeline": [
    {
      title: "Raw transaction",
      short: "JSON from Helius",
      text: "Helius streams every pump.fun and PumpSwap transaction as raw JSON. Each message goes straight to a pool of parser workers, so parsing never blocks the main process.",
    },
    {
      title: "Parser workers",
      short: "validate and decode",
      text: "A worker validates the message and skips failed transactions. The queue in front of the workers has a cap. If it fills up or a worker times out, the message is dropped and a coverage gap is recorded with the reason.",
    },
    {
      title: "Typed events",
      short: "what happened",
      text: "One transaction can hold a swap, a token creation and a migration. The parser works out which program handled it, whether the user bought or sold, and which side is the token and which is the quote asset.",
      chips: ["swap", "token created", "graduated"],
    },
    {
      title: "Price and enrich",
      short: "reserves to USD",
      text: "Price comes from the reserves after the trade, converted to USD. Volume, liquidity, market cap and bonding-curve progress are added. If no valid price can be computed, the trade is dropped.",
    },
    {
      title: "Publish",
      short: "Redis and trade stream",
      text: "The update goes to browsers through Redis. The trade goes onto a stream that the trade writer and the ranking service both read.",
    },
  ],
  "picknick-index": [
    {
      title: "Photo library",
      short: "PhotoKit",
      text: "The indexer scans the library through PhotoKit and hands each photo to the extractors. Running it again only processes photos that are new or changed, so it is safe to call whenever the app opens.",
    },
    {
      title: "Meaning",
      short: "MobileCLIP, Core ML",
      text: "MobileCLIP turns the photo into 512 numbers. Text goes through the matching text model into the same space, so a sentence can be compared with a photo directly.",
    },
    {
      title: "Words",
      short: "Vision labels and text",
      text: "Vision adds labels like dog or beach, and reads text inside photos. Text reading is the expensive step, so it runs on screenshots by default.",
    },
    {
      title: "Place",
      short: "offline GeoNames",
      text: "GPS coordinates become a city and country from a GeoNames file that ships with the app. The usual geocoding APIs call Apple's servers, which would break the promise that nothing leaves the phone.",
    },
    {
      title: "One SQLite file",
      short: "the whole index",
      text: "Embeddings, labels, text and places all go into a single SQLite file on the device. There is no vector database. Search holds the embeddings in memory and compares them directly.",
    },
  ],
  "picknick-search": [
    {
      title: "Query",
      short: "dog on a beach",
      text: "The query is checked for place names, longest phrase first, so \"new york\" is not read as New South Wales. Names of people you have labelled are picked out the same way.",
    },
    {
      title: "Four signals",
      short: "each scores a photo",
      text: "Meaning (the query embedded and compared with every photo), Vision labels, text found inside photos, and place names. Each one gives a photo its own probability of being a match.",
      chips: ["meaning", "labels", "text", "place"],
    },
    {
      title: "One probability",
      short: "noisy-OR",
      text: "The signals combine with a noisy-OR, so a photo counts as a match if any signal says it is. An exact text or place hit scores 0.99. Meaning scores come from a logistic fit on 298 labelled photos.",
    },
    {
      title: "Top N, minimum",
      short: "you set both",
      text: "Results are cut at your minimum probability, then limited to the top N. A query with no good match returns nothing instead of the least-bad photos.",
    },
    {
      title: "Optional: ask an AI",
      short: "text only, with consent",
      text: "A remote AI can ask a question. The broker runs the search and builds a text summary of the matching photos: dates, places, labels. You review it, and only then does it leave. It never holds pixels or photo ids.",
    },
  ],
};
