export const situations = [
  { id: "late", label: "Late to work", emoji: "⏰" },
  { id: "meeting", label: "Missed a meeting", emoji: "📅" },
  { id: "reply", label: "Ignored a message", emoji: "📱" },
  { id: "gym", label: "Skipped the gym", emoji: "🏋️" },
]

export const styles = [
  { id: "corporate", label: "Corporate", emoji: "💼" },
  { id: "scifi", label: "Sci-Fi", emoji: "🛸" },
  { id: "parent", label: "Parent-approved", emoji: "👨‍👩‍👧" },
  { id: "unhinged", label: "Unhinged", emoji: "🪿" },
]

const prefixes = {
  corporate: [
    "Following a review,",
    "For full transparency,",
    "Per emergency protocol,",
  ],
  scifi: [
    "After a temporal audit,",
    "According to mission control,",
    "Due to a minor wormhole,",
  ],
  parent: [
    "According to my family,",
    "Before I could leave home,",
    "I have been informed that",
  ],
  unhinged: [
    "Please document that",
    "I wish I were joking, but",
    "Against my better judgement,",
  ],
}

const causes = {
  corporate: [
    "my commute was rerouted by a suspiciously confident pigeon",
    "the office elevator began negotiating exclusively in Morse code",
    "a goat joined the video call as an unauthorized stakeholder",
    "my calendar experienced a critical conflict with a bakery delivery",
  ],
  scifi: [
    "my bus entered a temporary wormhole behind the bakery",
    "a time traveler borrowed my phone charger and altered the timeline",
    "my apartment was briefly relocated to another dimension",
    "the AI traffic lights declared emotional bankruptcy",
  ],
  parent: [
    "a lizard took operational control of the kitchen",
    "my aunt launched a full investigation into one missing sock",
    "the rice cooker started making suspicious noises",
    "my family decided I looked hungry and delayed all departure plans",
  ],
  unhinged: [
    "a goose challenged me to a legally binding duel",
    "the toaster became self-aware and demanded a mediator",
    "my neighbour's cat promoted me to assistant manager",
    "a pigeon stole my transport card and refused to negotiate",
  ],
}

const endings = {
  late: [
    "My arrival has been delayed beyond the approved timeline.",
    "I will arrive shortly, assuming reality remains stable.",
    "The situation is being actively monitored by absolutely nobody.",
  ],
  meeting: [
    "I was unable to attend without escalating the incident.",
    "My attendance was temporarily suspended by forces beyond reason.",
    "I regret missing the meeting, but the evidence would sound fabricated.",
  ],
  reply: [
    "I saw the message, then events became unnecessarily complicated.",
    "My response was delayed by a highly avoidable crisis.",
    "I intended to reply immediately, but the universe filed an objection.",
  ],
  gym: [
    "Physical activity was postponed for public safety reasons.",
    "My fitness plan remains conceptually strong.",
    "Leg day was rescheduled after an unexpected encounter with destiny.",
  ],
}

const scoreRanges = {
  corporate: [60, 92],
  scifi: [18, 58],
  parent: [40, 75],
  unhinged: [1, 28],
}

const randomItem = (items) =>
  items[Math.floor(Math.random() * items.length)]

const getVerdict = (score) => {
  if (score >= 80) return "Alarmingly credible"
  if (score >= 55) return "Could fool a sleepy manager"
  if (score >= 30) return "Needs more details"
  return "Career-ending, but iconic"
}

export function generateExcuse(situation, style) {
  const [min, max] = scoreRanges[style]
  const score = Math.floor(Math.random() * (max - min + 1)) + min

  return {
    text: `${randomItem(prefixes[style])} ${randomItem(
      causes[style],
    )}. ${randomItem(endings[situation])}`,
    score,
    verdict: getVerdict(score),
    incidentId: `INC-${Math.floor(1000 + Math.random() * 9000)}`,
  }
}