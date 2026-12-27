# MITHOS • n8n automation samples

These are original development examples with fictional inputs. The videos illustrate the intended review process. They are not recordings of client systems. Each flow ends with data in the execution panel. No email, routing action, payment or account update is performed.

## Files and expected results

| Sample | Test input | Expected reviewed suggestion |
|---|---|---|
| lead | Chennai salon asks about booking online | Website and a follow-up about services and time slots |
| support | Duplicate charge for order 204 | Billing queue and a reason for routing |
| invoice | INV-042, print samples, 2000 + 360 = 2360 INR | Number and three amounts, checked against the supplied line |

### Run the offline samples
1. Create a blank workflow in a local n8n development instance. From the workflow menu choose Import from File. Pick one flows/*-offline.json. Repeat separately for each sample. Keep all workflows unpublished.
2. Inspect Run demo → Sample input → Fixed illustration → Validate for review. Run manually. Inspect the last node's JSON output. The offline AI response is a fixed fixture. Changing the input does not run a model.
3. Try an invalid result in Fixed illustration by returning [{json:{response:'{}'}}] from the Code node. The final node should return Manual triage, no suggestion and actionTaken false. Restore the fixture afterwards.

### Run with a model
Import the matching *-ollama.json separately. These variants use a local n8n HTTP Request node and a Code node. No paid API or cloud key is bundled. Use llama3.2 in a local Ollama instance reachable from n8n. The default address http://ollama:11434/api/generate assumes the starter kit Docker network. If running both processes natively on one computer, edit Local Ollama to http://127.0.0.1:11434/api/generate. A hosted runner cannot use your laptop's localhost. Keep the model service private. Check the host and model before running. Network errors stop the run. Invalid model output falls back to manual triage.

Results vary with the model. Test only fictional input. The validators check allowed fields and basic format, not business accuracy. The invoice demo expects plain text in the sample's exact pipe-separated integer format. It does not perform OCR or general accounting. Before real use add authenticated inputs, data minimisation, error handling, review permissions and explicit approval for external actions.

## GitHub reference notes
These are paraphrased implementation notes. No upstream workflow or documentation is presented as MITHOS client work.

- [n8n AI starter kit](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/docker-compose.yml) — local Ollama service, port 11434 and llama3.2. Git blob 2396264e99a47b892f0075cee70e55f4d0e3f4b4.
- [n8n Text Classifier](https://github.com/n8n-io/n8n-docs/blob/main/docs/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.text-classifier.md) — lead and support examples use a small set of allowed labels. Git blob 28bf7dc3ec717130f05b242c02cf12e33a42d1cb.
- [n8n Information Extractor](https://github.com/n8n-io/n8n-docs/blob/main/docs/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor.md) — invoice example turns text into fields, then compares them with the source. Git blob 759bf17cd6bb7011a3bc5d63b61d2d69bfc1c195.
- [Ollama API](https://github.com/ollama/ollama/blob/main/docs/api.md) — generation endpoint, structured output and non-streaming responses. Git blob eaceb57141a13d13b89ce35f7fddba05325304ba. [Current API reference](https://docs.ollama.com/api/generate).

The workflows implement these patterns via HTTP and code. They do not require the dedicated classifier or extractor nodes.

## Regenerate
From the Astro root, node automation-samples/build.mjs regenerates the six exports and runs fixture tests. To render all three videos again use python automation-samples/render.py with Python 3, Pillow, NumPy and FFmpeg with libx264 on PATH. The Montserrat font licence is included. Edit the generator before regenerating exports. Keep private workflow files outside public/.
