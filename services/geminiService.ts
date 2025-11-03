import { GoogleGenAI } from "@google/genai";
import { TeamGames, Team } from '../types';

export async function fetchUpcomingGames(teams: Team[]): Promise<TeamGames[]> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  if (teams.length === 0) {
    return [];
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const teamList = teams.map(team => `- ${team.name} (${team.sport})`).join('\n');

  const prompt = `
    Fetch the upcoming games for the following teams:
    ${teamList}

    Provide the response as a JSON array of objects. Each object should represent a team and have the following structure:
    {
      "teamName": "The exact team name as provided in the request",
      "games": [
        {
          "opponent": "Opponent's Name",
          "dateTime": "YYYY-MM-DDTHH:mm:ssZ",
          "competition": "Competition/Tournament Name",
          "location": "Venue/City"
        }
      ]
    }

    For each team, use the exact team name I provided in your response's "teamName" field.
    When a team name includes a suffix like "U21", "U23", "B team", or "Reserves", it is crucial that you find the schedule for that specific youth or reserve team, not the senior/main team.
    If a team has no upcoming games, return an empty "games" array for that team.
    Only include games that have not yet occurred.
    Do not include any text, explanations, or markdown formatting outside of the JSON array. The output must be a single, valid JSON array.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const textResponse = response.text;
    
    const jsonString = textResponse.replace(/```json/g, '').replace(/```/g, '').trim();

    const parsedData: TeamGames[] = JSON.parse(jsonString);
    return parsedData;
  } catch (error) {
    console.error("Error fetching or parsing game data:", error);
    throw new Error("Failed to fetch game schedules. The API response might be invalid.");
  }
}