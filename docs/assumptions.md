# Assumptions

EcoBuddy AI is designed for awareness, coaching, and hackathon evaluation. The following assumptions were made during development:

- Emission factors are simplified estimates for consumer-level lifestyle categories.
- The app is a client-side single-page experience that does not require user accounts.
- Assessment state is stored in `localStorage` for the session and is not intended as a secure persistence layer.
- Gemini is accessed directly from the browser with an environment variable when configured.
- Local predefined answers and keyword responses provide an offline fallback and reduce dependency on live API calls.
- Flights are modeled with a single average flight emission of 250 kg CO2e per year.
- Water and plastic categories are treated as lifestyle proxies rather than exact utility metering.
