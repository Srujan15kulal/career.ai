import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function POST(request: NextRequest) {
  try {
    const { topic, numQuestions } = await request.json()

    if (!topic || !numQuestions) {
      return NextResponse.json(
        { error: 'Topic and number of questions are required' },
        { status: 400 }
      )
    }

    // Check if OpenAI API key is available
    if (!process.env.OPENAI_API_KEY) {
      // Return sample questions if no API key
      return NextResponse.json({
        questions: generateSampleQuestions(topic, numQuestions)
      })
    }

    // Generate questions using OpenAI
    const prompt = `Generate ${numQuestions} multiple choice questions about ${topic} for computer science students. 
    
    Requirements:
    - Each question should have 4 options (A, B, C, D)
    - Only one correct answer per question
    - Include explanations for correct answers
    - Questions should be of varying difficulty levels
    - Focus on practical and theoretical knowledge
    
    Format the response as a JSON array with the following structure:
    [
      {
        "id": "unique_id",
        "question": "Question text here?",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": 0,
        "explanation": "Explanation for why this is the correct answer"
      }
    ]
    
    Note: correctAnswer should be the index (0-3) of the correct option.`

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an expert computer science educator who creates high-quality multiple choice questions for students."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000,
    })

    const responseText = completion.choices[0]?.message?.content || ''
    
    // Try to parse the JSON response
    let questions
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        questions = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No valid JSON found in response')
      }
    } catch (parseError) {
      console.error('Error parsing OpenAI response:', parseError)
      // Fallback to sample questions
      questions = generateSampleQuestions(topic, numQuestions)
    }

    return NextResponse.json({ questions })

  } catch (error) {
    console.error('Error generating questions:', error)
    
    // Return sample questions as fallback
    const { topic, numQuestions } = await request.json()
    return NextResponse.json({
      questions: generateSampleQuestions(topic, numQuestions)
    })
  }
}

function generateSampleQuestions(topic: string, numQuestions: number) {
  const sampleQuestions = {
    'Programming Basics': [
      {
        id: '1',
        question: 'What is the time complexity of binary search?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctAnswer: 1,
        explanation: 'Binary search has a time complexity of O(log n) as it divides the search space in half with each iteration.'
      },
      {
        id: '2',
        question: 'Which data structure follows LIFO principle?',
        options: ['Queue', 'Stack', 'Tree', 'Graph'],
        correctAnswer: 1,
        explanation: 'Stack follows Last In First Out (LIFO) principle where the last element added is the first one to be removed.'
      }
    ],
    'Data Structures': [
      {
        id: '1',
        question: 'What is the primary purpose of a hash table?',
        options: ['Sorting data', 'Fast data retrieval', 'Data compression', 'Data encryption'],
        correctAnswer: 1,
        explanation: 'Hash tables are designed for fast data retrieval with average O(1) time complexity for search operations.'
      },
      {
        id: '2',
        question: 'Which sorting algorithm has the best average-case time complexity?',
        options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
        correctAnswer: 1,
        explanation: 'Quick Sort has an average-case time complexity of O(n log n), making it one of the most efficient sorting algorithms.'
      }
    ],
    'Algorithms': [
      {
        id: '1',
        question: 'What is the main advantage of using a linked list over an array?',
        options: ['Faster access to elements', 'Dynamic size', 'Better memory usage', 'Easier to implement'],
        correctAnswer: 1,
        explanation: 'Linked lists can grow and shrink dynamically, unlike arrays which have a fixed size.'
      },
      {
        id: '2',
        question: 'Which algorithm is used to find the shortest path in a weighted graph?',
        options: ['Breadth-First Search', 'Depth-First Search', "Dijkstra's Algorithm", 'Binary Search'],
        correctAnswer: 2,
        explanation: "Dijkstra's algorithm is specifically designed to find the shortest path between nodes in a weighted graph."
      }
    ],
    'Database Systems': [
      {
        id: '1',
        question: 'What is ACID in database transactions?',
        options: ['A programming language', 'A set of properties', 'A database type', 'A query language'],
        correctAnswer: 1,
        explanation: 'ACID stands for Atomicity, Consistency, Isolation, and Durability - properties that ensure reliable database transactions.'
      },
      {
        id: '2',
        question: 'Which normal form eliminates transitive dependencies?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        correctAnswer: 2,
        explanation: 'Third Normal Form (3NF) eliminates transitive dependencies by ensuring that non-key attributes depend only on the primary key.'
      }
    ],
    'Web Development': [
      {
        id: '1',
        question: 'What does REST stand for in RESTful APIs?',
        options: ['Remote State Transfer', 'Representational State Transfer', 'Resource State Transfer', 'Request State Transfer'],
        correctAnswer: 1,
        explanation: 'REST stands for Representational State Transfer, which is an architectural style for designing networked applications.'
      },
      {
        id: '2',
        question: 'Which HTTP method is used to create a new resource?',
        options: ['GET', 'POST', 'PUT', 'DELETE'],
        correctAnswer: 1,
        explanation: 'POST is typically used to create new resources, while GET retrieves, PUT updates, and DELETE removes resources.'
      }
    ]
  }

  // Return questions for the specific topic, or default to Programming Basics
  const topicQuestions = sampleQuestions[topic as keyof typeof sampleQuestions] || sampleQuestions['Programming Basics']
  return topicQuestions.slice(0, numQuestions)
}

