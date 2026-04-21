import { SightWordsLevel } from '../types';

export const SIGHT_WORDS_DATA: SightWordsLevel[] = [
  {
    level: 100,
    title: "Tier 1: Beginner / Kindergarten",
    focus: "Primary survival needs and basic emotional states.",
    impact: "Communication is restricted to immediate physical requirements (e.g., 'water', 'tired') and high-frequency nouns.",
    tests: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      title: `100 words - Test ${i + 1}`,
      words: i === 0 ? ["apple", "ball", "cat", "dog", "fish", "house", "table", "chair", "book", "pencil"] : 
             i === 1 ? ["window", "door", "tree", "shoe", "shirt", "pants", "coat", "hat", "friend", "school"] :
             i === 2 ? ["teacher", "student", "play", "run", "jump", "walk", "sit", "stand", "eat", "drink"] :
             i === 3 ? ["sleep", "wake", "hot", "cold", "happy", "sad", "big", "small", "tall", "short"] :
             i === 4 ? ["fast", "slow", "old", "young", "morning", "night", "afternoon", "evening", "week", "month"] :
             i === 5 ? ["year", "today", "yesterday", "tomorrow", "now", "later", "soon", "here", "there", "everywhere"] :
             i === 6 ? ["car", "bike", "bus", "train", "airplane", "boat", "city", "town", "street", "road"] :
             i === 7 ? ["park", "shop", "market", "restaurant", "hospital", "bank", "post office", "library", "zoo", "museum"] :
             i === 8 ? ["bed", "kitchen", "bathroom", "living room", "bedroom", "phone", "television", "computer", "radio", "music"] :
             ["song", "movie", "game", "art", "picture", "painting", "sport", "team", "ball", "goal"],
      exercises: [
        { type: "definition", prompt: `Explain the meaning of these words orally or through matching.` },
        { type: "sentence", prompt: "Practice creating very short sentences (2-3 words) with these words." }
      ]
    }))
  },
  {
    level: 300,
    title: "Tier 2: Basic Communication / Elementary G1–3",
    focus: "Social interaction and peer-to-peer bonding.",
    impact: "Can engage in routine social exchanges and describe daily activities (e.g., 'I play with my friends').",
    tests: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      title: `300 words - Test ${i + 1}`,
      words: i === 0 ? ["friend", "school", "house", "food", "morning", "night", "teacher", "walk", "play", "animal", "book", "music", "dance"] :
             i === 1 ? ["sing", "talk", "run", "swim", "jump", "fly", "laugh", "cry", "sleep", "wake", "wake up", "drive", "ride"] :
             i === 2 ? ["sit down", "stand up", "eat breakfast", "eat lunch", "eat dinner", "drink water", "go", "come", "visit", "arrive", "leave"] :
             i === 3 ? ["watch", "listen", "read", "write", "speak", "see", "hear", "smell", "taste", "touch", "feel", "think"] :
             i === 4 ? ["understand", "forget", "remember", "believe", "hope", "help", "wait", "need", "want", "like", "dislike", "love"] :
             i === 5 ? ["hate", "enjoy", "play games", "study", "work", "walk to school", "drive to school", "travel", "go shopping", "go to work"] :
             i === 6 ? ["stay at home", "sleep well", "wake up early", "cook", "clean", "wash", "wash the dishes", "take a shower", "take a bath", "brush teeth"] :
             i === 7 ? ["get dressed", "put on clothes", "take off clothes", "go out", "go in", "turn on", "turn off", "open", "close", "look", "watch TV"] :
             i === 8 ? ["look at", "point", "listen to music", "read books", "go to the park", "go to the zoo", "ride a bike", "ride a bus", "get on the bus", "get off the bus", "talk to someone"] :
             ["ask for help", "give", "take", "return", "borrow", "lend", "play soccer", "play basketball", "play tennis", "play football", "play volleyball", "swim in the pool", "climb a tree", "jump rope", "walk in the park", "run a race", "play chess", "play cards", "play the piano", "play the guitar"],
      exercises: [
        { type: "sentence", prompt: "Use the given words to form complete sentences (S+V+O)." },
        { type: "definition", prompt: "Define the word and describe one time you used it or saw it." }
      ]
    }))
  },
  {
    level: 500,
    title: "Tier 3: General Conversation / Elementary G4–6",
    focus: "Opinion-sharing and active group contributions.",
    impact: "Can express internal thoughts and subjective feelings (e.g., 'I think', 'I feel').",
    tests: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      title: `500 words - Test ${i + 1}`,
      words: i === 0 ? ["animal", "park", "water", "family", "food", "story", "dance", "favorite", "birthday", "sing", "examine"] :
             i === 1 ? ["exist", "exchange", "exclusive", "expand", "excited", "efficient", "elite", "energy", "evidence", "exhibit", "exclusive"] :
             i === 2 ? ["eager", "enough", "enjoyable", "exchange", "estimate", "expression", "explain", "external", "enhance", "examine", "escape"] :
             i === 3 ? ["encourage", "evaluate", "educate", "example", "essential", "environment", "effect", "economy", "enjoy", "educational", "elevate"] :
             i === 4 ? ["extend", "engage", "expression", "evolve", "emergency", "examine", "elevate", "equality", "explore", "essential", "experience"] :
             i === 5 ? ["effort", "execute", "exchange", "evidence", "eliminate", "environment", "evaluate", "example", "explore", "educational", "example"] :
             i === 6 ? ["exclusive", "expand", "effective", "eager", "evaluation", "establish", "estimate", "examine", "eventual", "enthusiastic", "execute"] :
             i === 7 ? ["embark", "energy", "equality", "embarrass", "exchange", "exhaust", "emergency", "experience", "expectation", "expensive", "evidence"] :
             i === 8 ? ["education", "evaluate", "elusive", "entire", "evaluate", "enrich", "example", "excuse", "execute", "enrich", "exchange"] :
             ["emphasize", "enthusiastic", "efficient", "evidence", "expert", "escape", "evolve", "examine", "eager", "essential", "endure"],
      exercises: [
        { type: "story", prompt: "Create a simple story (4-5 linked sentences) using at least 5 of the given words." },
        { type: "definition", prompt: "Provide a detailed definition and use the word in an opinion-based sentence." }
      ]
    }))
  },
  {
    level: 700,
    title: "Tier 3.5: Extended Communication / Bridge Level",
    focus: "Complex expressions and connecting multiple ideas.",
    impact: "Able to form sentences connecting multiple ideas and provide detailed situational explanations.",
    tests: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      title: `700 words - Test ${i + 1}`,
      words: i === 0 ? ["accelerate", "adaptation", "admission", "adopt", "advisory", "aggressive", "agreement", "alienation", "ambiguity", "analyze"] :
             i === 1 ? ["analyze", "ancient", "attention", "attempt", "attraction", "authority", "biological", "billion", "borrow", "building"] :
             i === 2 ? ["calculator", "cancer", "character", "chronic", "complete", "contrast", "construct", "conversation", "complex", "contrast"] :
             i === 3 ? ["cultural", "celebrate", "development", "document", "debate", "diversity", "difference", "disease", "distribution", "dynamic"] :
             i === 4 ? ["evolution", "engagement", "engineer", "establish", "expectation", "education", "exclusive", "experiment", "ecology", "evidence"] :
             i === 5 ? ["engine", "educate", "economy", "ethical", "entertainment", "emotional", "environmental", "evaluation", "expert", "elusive"] :
             i === 6 ? ["eliminate", "eager", "enterprise", "enrich", "economist", "evolution", "examine", "endanger", "escape", "equality"] :
             i === 7 ? ["expression", "environment", "explore", "examine", "external", "evolve", "emerge", "experiment", "essential", "explain"] :
             i === 8 ? ["expand", "estimate", "essential", "equation", "employ", "examine", "elaborate", "engage", "education", "establish"] :
             ["empathy", "enrich", "evaluate", "execute", "electrical", "embarrassing", "environmental", "expansion", "exercise", "eliminate"],
      exercises: [
        { type: "sentence", prompt: "Create complex sentences using conjunctions (although, while, because) with these words." },
        { type: "situation", prompt: "Describe a specific situation using 3-4 words (e.g., 'What would you do if you discovered a secret memory?')." }
      ]
    }))
  },
  {
    level: 1000,
    title: "Tier 4: Advanced Communication / Secondary Level+",
    focus: "Abstract concepts and complex thematic mastery.",
    impact: "Moves beyond concrete observation into abstract thematic argumentation and logical depth.",
    tests: Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      title: `1000 words - Test ${i + 1}`,
      words: i === 0 ? ["accelerate", "adaptation", "admission", "assumption", "billion", "biology", "benefit"] :
             i === 1 ? ["chronic", "clarify", "calculate", "construction", "development", "describe", "diploma"] :
             i === 2 ? ["determine", "diagnosis", "diversity", "document", "debt", "dynamic", "evolution"] :
             i === 3 ? ["engineer", "ethical", "education", "engine", "enterprise", "engage", "evaluate"] :
             i === 4 ? ["enrich", "expand", "experiment", "enterprise", "explain", "evaluation", "essential"] :
             i === 5 ? ["explore", "establish", "electrical", "eliminate", "empathy", "evaluate", "evidence"] :
             i === 6 ? ["elevate", "economist", "exclusive", "ecology", "ethical", "expression", "explore"] :
             i === 7 ? ["expand", "emphasize", "engage", "experience", "economy", "establish", "examine"] :
             i === 8 ? ["eliminate", "endanger", "excite", "expansion", "education", "explanation", "evaluate"] :
             ["eliminate", "exclusive", "execution", "explore", "evidence", "engagement", "extreme"],
      exercises: [
        { type: "sentence", prompt: "Expand these words into abstract arguments or logical propositions." },
        { type: "situation", prompt: "Discuss a complex social concept using at least 4 words from the list (e.g., 'How does leadership impact community responsibility?')." }
      ]
    }))
  }
];
