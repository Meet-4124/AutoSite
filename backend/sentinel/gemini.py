import json
import re
from django.conf import settings
import google.generativeai as genai




def gemini_fact_check(claim: str) -> dict:
    """Call Gemini to fact-check a claim."""
    try:
        # Configure the client (this is the correct way)
        client = genai.Client(api_key=settings.GOOGLE_GEMINI_API_KEY)
        
        # Define the grounding tool
        grounding_tool = genai.types.Tool(google_search=genai.types.GoogleSearch())
        
        # Configure generation settings
        config = genai.types.GenerateContentConfig(tools=[grounding_tool])
        
        prompt = f"Fact-check this claim. Reply with JSON only: {{\"verdict\":\"Verified/Not Verified/Uncertain\",\"explanation\":\"brief explanation\"}}\n\nClaim: {claim}"
        
        # Make the request
        response = client.models.generate_content(
            model="gemini-2.0-flash-lite",
            contents=prompt,
            config=config,
        )
        
        # Extract JSON from response
        text = response.text.strip()
        json_match = re.search(r'\{.*\}', text, re.DOTALL)
        if json_match:
            data = json.loads(json_match.group(0))
            return {
                "verdict": data.get("verdict", "uncertain"),
                "explanation": data.get("explanation", "No explanation"),
                "gemini_id": ""
            }
        else:
            return {"verdict": "uncertain", "explanation": text[:100], "gemini_id": ""}
            
    except Exception as e:
        print(f"[DEBUG] Gemini error: {e}")
        return {"verdict": "uncertain", "explanation": f"Error: {str(e)[:100]}", "gemini_id": ""}
