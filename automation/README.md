# MITHOS | Enquiry review

This original sample follows the n8n + Ollama architecture from [n8n's GitHub starter kit](https://github.com/n8n-io/self-hosted-ai-starter-kit). Its [compose file](https://github.com/n8n-io/self-hosted-ai-starter-kit/blob/main/docker-compose.yml) uses the ollama service on port 11434 and downloads llama3.2 (reviewed Git blob 2396264e99a47b892f0075cee70e55f4d0e3f4b4). No upstream workflow, credentials, clients or model weights are bundled. No affiliation implied.

## Try the workflow

1. In n8n open a blank workflow. Use the top-right menu, Import from File, and select automation/offline.json. Leave it unpublished. Click Execute Workflow. Click Review draft and inspect Output → JSON. The built-in simulated reply requires no model or external requests. Changing the message alone will not change this fixed reply.
2. Expect service Website, a question about services and time slots, status Human review required and sent false. No email, CRM, approval task or notification is created. Review is a manual step outside of this demo.
3. To try real inference, import automation/ollama.json separately. Use a trusted development n8n instance with local Ollama and llama3.2 installed. The default URL assumes the starter kit's shared Docker network. On a single native host use http://127.0.0.1:11434/api/generate instead. For another setup use a private endpoint reachable from the n8n process. Do not expose Ollama publicly. Keep default access protections in place. Hosted n8n cannot reach your laptop via localhost.
4. Inspect Ask local Ollama before running. Execute manually with the synthetic salon request. To test another case, edit the message string in Sample enquiry to “Can you design a new logo for our bakery?” and run again. Expect a branding suggestion, but model output varies. Invalid service names or malformed responses become Manual triage. Transport errors stop execution. Check the host, model and network if the request fails.
5. This is a development sample. Only use fictional input. The checks cover format, not accuracy. A human should review all output. Do not connect production forms without authentication, input controls, data retention rules, failure handling and explicit approval before any send.

## Rebuild

From the project root run node automation/build.mjs to regenerate both exports and exercise the code nodes against fixtures. To change the demo, edit the generator first. For the silent 14-second clip run python automation/render.py with Python 3, Pillow, NumPy and ffmpeg with libx264 on PATH. The bundled Montserrat fonts include OFL.txt. The video is an illustration, not an execution recording. It is independent of n8n.

[Workflow imports](https://docs.n8n.io/workflows/export-import/) · [Ollama generate API](https://docs.ollama.com/api/generate)
