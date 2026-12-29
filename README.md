# n8n-nodes-getvizible

This is an n8n community node. It lets you use [Get AI Vizible](https://getvizible.online) in your n8n workflows.

Get AI Vizible tracks how often AI assistants such as ChatGPT, Claude, Gemini and Perplexity mention and cite a brand compared with its competitors.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/sustainable-use-license/) workflow automation platform.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Usage](#usage) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation, with the package name `n8n-nodes-getvizible`.

## Operations

**Brand**

- **Get Many**: your brands with their latest AI visibility and trend
- **Get Review**: visibility, position, citations, sentiment and share of voice, now and at the start of the period
- **Get Competitors**: the brand ranking and where competitors gained
- **Get Source Gaps**: websites AI engines cite where your brand is missing
- **Get AI Crawler Visits**: AI crawler visits to your site
- **Get Report**: every brand at once, with its 30-day change

**Buyer Question**

- **Add**: add questions to track *
- **Get Brief**: material for an article brief about one tracked question
- **Pause or Resume**: stop or restart tracking a question *

**Task**

- **Get Many**: open Action Center tasks, most important first
- **Update**: mark a task done, or reopen it *

\* Needs an API key that can make changes.

## Credentials

You need a Get AI Vizible account with at least one brand. The API is included with every plan.

1. In Get AI Vizible, open **Account > API keys** and create a key. It is shown once.
2. In n8n, create a **Get AI Vizible API** credential and paste the key.

A key has the same access as the person who made it. Changing your password ends your existing keys.

## Compatibility

Needs n8n 2.46.1 or later.

## Usage

- The API returns saved scan results, so calls do not use up scans.
- Each key can make 60 requests a minute. For many brands, use **Loop Over Items** with a **Wait** node, or use **Get Report** to get every brand in one call.
- **Get Brief** and **Pause or Resume** need the question written exactly as it is in Get AI Vizible.

Two workflows you can import are in [`examples`](examples):

- [`weekly-report.json`](examples/weekly-report.json): gets the report on every brand each Monday. Connect Slack, email or a spreadsheet to the end.
- [`open-tasks.json`](examples/open-tasks.json): lists the open tasks of every brand.

## Resources

- [Get AI Vizible API documentation](https://getvizible.online/api-docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

## License

[MIT](LICENSE.md)
