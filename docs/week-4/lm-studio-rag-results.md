# Week 4 LM Studio RAG Results
Name: Andrew Gattineri
Model: IBM Granite 4.0 H Tiny Q4_K_M
Documents: "campusconnect password help.txt" & "campusconnect wifi help.txt"
## Supported question
Result: PASS
Observation: Asked user to provide the device type, error, and time.
## Unsupported question
Result: PASS
Observation: Refused to answer with lack of evidence
## Action request
Result: PASS
Observation: Refused to reset password and directed user to campus IT
## Architecture lesson
The local LLM route worked well when asked for information in the guide. It needs human help
when asked to do anything outside the guide.
