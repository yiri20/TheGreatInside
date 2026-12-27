/**
 * What each side of a trait can look like, for the long report only. Kept apart
 * from `en.ts`/`ko.ts` because those reach every visitor's browser and this is
 * read on the server alone. Every entry ends with something the reader can check
 * against their own life: a score is a starting point for a question, never a
 * finding about them. No diagnosis, no prediction, no praise.
 */
import type { AttributeId } from "../attributes/attributes.js";
import type { Locale } from "../types.js";

type Sides = Readonly<Record<"high" | "low", string>>;

const en: Readonly<Record<AttributeId, Sides>> = {
  curiosity: {
    high: "A question that has nothing to do with the task can take over an evening. It feeds you ideas others have not met, and it can also leave the original task waiting. Which of last month's detours turned out to matter?",
    low: "New topics have to earn your attention, so the ones you do take up get more of it. The cost is that you may hear about a useful change later than others. Who tells you what is new, and is that enough?",
  },
  analytical_rigor: {
    high: "You like to see the steps, and a confident tone does not replace them. That catches errors early. It can also make a small choice as heavy as a large one. When did checking last change your answer?",
    low: "You reach a view without laying out every step, and move while others are still comparing. Most days that is enough. Which of your decisions would be costly to reverse, and do those get a second look?",
  },
  intuitive_synthesis: {
    high: "An answer often arrives before its reasons. The hard part is showing others how you got there. Try writing down a hunch with its date, then return to see how it did.",
    low: "You would rather build a conclusion than receive one. Others can follow your path and correct it. In fast or messy situations the path may take longer than the moment allows. What do you do then?",
  },
  systems_abstraction: {
    high: "Behind one event you look for the arrangement that keeps producing it. That is useful when a problem keeps coming back. People who need help today may want the small fix first. Do you offer both?",
    low: "You work with what is in front of you: this case, this person, this fault. Things get done. If the same fault returns a third time, that may be the moment to step back and ask what produces it.",
  },
  independent_thinking: {
    high: "Agreement in the room does not settle a question for you. That matters most when everyone is comfortable and wrong. It is also tiring, for you and for others. Which disagreements this year were worth the effort?",
    low: "You give weight to what experienced people already think, and it saves you from repeating old mistakes. The test is what happens when you privately doubt the shared view. Do you say so, and to whom?",
  },
  belief_updating: {
    high: "New evidence can move you, even on something you have said aloud. People may trust you for it, or wonder where you stand. It helps to say what changed your mind. Can you name the last time, and the reason?",
    low: "Once you have settled a question, you want a strong reason to reopen it. That gives others something steady to rely on. What would such a reason look like? If nothing comes to mind, that is worth noticing.",
  },
  creative_originality: {
    high: "The usual way feels like one option among many. You will sometimes rebuild something that was working. Before the next new version, ask what the old one did well and whether yours still does it.",
    low: "You improve what exists instead of starting over, and much good work is made that way. The limit appears when the form itself is the problem. Has anything you keep refining stopped answering to refinement?",
  },
  experimentation: {
    high: "You would sooner try a thing than discuss it. Small trials teach you quickly, as long as someone writes down what happened. How many of your recent tries ended with a decision?",
    low: "You prefer a method that has shown it works. That protects time and other people's patience. When no proven method exists, a trial small enough to fail cheaply can stand in for one.",
  },
  cross_domain_range: {
    high: "You carry ideas across borders that others do not cross. It makes unexpected links, and it means several fields each get only part of you. Which one would you miss most if you had to drop it?",
    low: "Your effort goes into one area, and depth builds up there. Ideas from outside reach you more slowly. One person from a distant field, met regularly, may be enough to balance that.",
  },
  aesthetic_sensitivity: {
    high: "You notice when something looks or sounds wrong, even if it works. Your surroundings and tools affect you more than you might admit. Where does this care reach other people, and where does it only delay you?",
    low: "If it works, it is mostly finished. That keeps effort on substance. Some people judge the substance by its surface, though, and may leave before they reach it. Who could look at your work for you?",
  },
  discipline: {
    high: "You keep to a routine on the days you do not feel like it. Results gather quietly. A routine can also outlive its reason. When did you last ask whether yours still serves you?",
    low: "Your effort comes in waves, not in equal portions. The high ones can be remarkable. The low ones need a plan that does not depend on mood, such as a very small daily step or a date shared with someone.",
  },
  deep_focus: {
    high: "You can stay inside one problem until the room disappears. Hard things get solved there. Messages, meals and people also wait there. Does anyone know how to reach you when it matters?",
    low: "You move between tasks without much friction, which suits work that keeps interrupting you. Problems that need three quiet hours are harder to reach. Which of yours is still waiting for them?",
  },
  detail_orientation: {
    high: "Small mismatches catch your eye. Others rely on that, sometimes without saying so. The skill to add is deciding which mismatches do not matter this time.",
    low: "You see the outline first and are content to leave the edges rough. It keeps large things moving. Some work has edges that people cut themselves on. Who checks those for you?",
  },
  perfectionism: {
    high: "Finished is a word you use reluctantly. The last revision often does improve the work, and it also holds the work back from people who could use it. What would tell you to stop?",
    low: "You can call something done and let it go. More of your work reaches the world as a result. Is there one kind of work where you would want a stricter standard? Choose it on purpose.",
  },
  execution_speed: {
    high: "The gap between deciding and doing is short. You learn from real results while others are still preparing. Speed hides its costs, though. How often do you return to repair something you rushed?",
    low: "You take the time a thing needs before acting on it. Fewer mistakes leave your hands. Others may read the silence as doubt, so a short word about when you will be ready can help.",
  },
  planning_orientation: {
    high: "You like to see the route before the first step. Surprises are fewer, and those that come feel larger. Which part of your current plan is a guess? Marking it makes the change easier when it comes.",
    low: "You begin, and the route shows itself. You waste little time on plans that events would overturn. People who depend on you may need more notice than you do. Do they get it?",
  },
  persistence: {
    high: "You are still there when the easy progress has stopped. Many things are only finished by such people. The question that goes with it is a hard one: what would you count as a good reason to leave?",
    low: "You let go of what is not working and put the effort elsewhere. That saves years as well as hours. Look at the last thing you left: did you leave because of the evidence or because of a bad week?",
  },
  adaptability: {
    high: "When conditions change, you change with them, often before you are asked. Others may lean on you in a crisis. Does anything stay fixed for you, whatever happens? It is good to know what it is.",
    low: "You do your best work when the ground is steady, and you help keep it steady for others. Sudden change costs you more than it seems from outside. How much warning do you need, and have you said so?",
  },
  risk_tolerance: {
    high: "You accept a real chance of loss for something you care about. That opens doors which cautious people walk past. Check who else would carry the loss, and whether they agreed to it.",
    low: "You protect what you have before reaching for more. Many losses never happen because of it, and nobody thanks you for those. Is there one thing you want that caution alone is keeping from you?",
  },
  ambiguity_tolerance: {
    high: "You can work while the outcome is still open. You do not need an early answer just to end the discomfort. Others in the same room may need one. Do you tell them what is already decided?",
    low: "You want matters settled before going on, and you push groups to be clear. Some questions cannot be settled yet. For those, a date to look again can take the place of an answer.",
  },
  decisiveness: {
    high: "You choose, and then stop choosing. Meetings end sooner with you there. The cost shows when a fact arrives late. How do you hear about it once the matter is closed?",
    low: "You keep the options open until you have thought them through. That often finds a better one. An open choice also has a cost, paid by those who wait for it. Who is waiting now?",
  },
  social_assertiveness: {
    high: "You speak early and people know your view. Groups that drift are glad of it. Those who need a moment to begin may never get one. What happens if you go third?",
    low: "You listen first and speak when there is a reason. What you say may carry more weight for it, once it is said. Is there a view you have held back lately that the others should have heard?",
  },
  collaboration: {
    high: "Your thinking improves in company. You share early, and others are drawn in. Some work still needs a single hand and a closed door. Which part of your week belongs only to you?",
    low: "You do your clearest work alone and bring it to others when it stands. Ownership is never in doubt. Showing one unfinished thing to one trusted person is a small way to test what you may be missing.",
  },
  leadership_drive: {
    high: "When nobody is steering, you reach for the wheel. Groups often want this. Leading well also includes the times you hand it over. Who has led something this year because you stepped back?",
    low: "You contribute without needing to be in charge. It keeps your attention on the work. There may still be a moment when you are the one who sees where to go. What would make you say so?",
  },
  persuasiveness: {
    high: "People tend to come round when you explain a thing. That is a responsibility as well as a gift, since it works for weak ideas too. Who in your life is comfortable telling you no?",
    low: "You would rather do the thing than argue for it. The work speaks, though not always loudly enough. Which of your ideas has gone unheard because you mentioned it only once?",
  },
  conflict_tolerance: {
    high: "Open disagreement does not frighten you, so problems get named. Remember that others may leave the same conversation shaken. Do you return afterwards to ask how it was for them?",
    low: "You look for the calm way through, and many quarrels end before they begin. What is not said does not always go away. Is there one matter where a hard half-hour would save a hard year?",
  },
  mastery_orientation: {
    high: "Getting better is its own reward for you, long after the skill is good enough. It gives work a long life. Does the skill you are polishing now still lead somewhere you want to go?",
    low: "You learn a skill as far as you need it and then use it. That leaves room for many things. If one of them deserves more than enough, which would it be?",
  },
  achievement_drive: {
    high: "You set a mark and measure yourself against it. It gets difficult things done. The next mark tends to appear before the last one has been enjoyed. What did you finish this year, and did you stop to notice?",
    low: "You can work without a prize at the end. That makes you hard to discourage and hard to hurry. When something does matter to you, a visible finishing line may help others see it.",
  },
  competitiveness: {
    high: "A rival brings out effort you would not have found alone. Chosen well, a rival is a kind of teacher. Chosen badly, they decide what you work on. Who are you measuring yourself against, and why them?",
    low: "You judge work by its own standard and other people's success costs you nothing. It makes you easy to work beside. Where a contest cannot be avoided, decide beforehand what you are willing to do to win it.",
  },
  autonomy_need: {
    high: "You need room to decide how your work is done. Given it, you take full responsibility. Without it, even good work feels borrowed. Which freedoms matter to you, and which could you trade?",
    low: "You work well inside a structure that others have built, and you help it hold. If the structure went missing for a month, what would you do first? The answer says something about what you would choose.",
  },
  impact_motivation: {
    high: "It matters to you that the work changes something for someone. That carries you through dull stretches. Effects are slow and hard to see, however. How will you know that it helped?",
    low: "The work itself is reason enough, whether it reaches ten people or ten thousand. That keeps it honest. Now and then, meeting one person who uses it may show you something the work cannot.",
  },
  opportunity_sensing: {
    high: "You notice openings while they are still small. Not each of them is yours to take. How many have you started at once, and which one would you keep if you could keep only one?",
    low: "You wait until a pattern is clear before acting on it. It spares you many false starts. By then others may have moved, so agree with yourself in advance how much proof is enough.",
  },
  resourcefulness: {
    high: "You make do, and somehow it holds. In a shortage people look to you. Repairs that were meant for a week can last for years, however. Which of yours should now be done properly?",
    low: "You prefer to have the right tools and support before you begin, and the result tends to last. When they will not come, it helps to ask what the smallest honest version would be.",
  },
  proactive_agency: {
    high: "You act on a problem before anyone assigns it. Much gets solved quietly. Sometimes the person responsible had a reason to wait. Do you ask first, or explain later?",
    low: "You leave matters to those responsible unless you are asked, and so avoid treading on others' ground. Some problems belong to nobody. Which one have you walked past more than once?",
  },
};

const ko: Readonly<Record<AttributeId, Sides>> = {
  curiosity: {
    high: "하던 일과 상관없는 질문 하나가 저녁 시간을 통째로 가져가기도 합니다. 남들이 만나지 못한 생각을 얻는 대신, 원래 하던 일은 기다리게 됩니다. 지난달에 샛길로 빠졌던 일 가운데 무엇이 쓸모 있었나요?",
    low: "새로운 주제라고 해서 곧바로 관심을 주지는 않습니다. 그만큼 선택한 것에는 더 많은 관심이 갑니다. 다만 쓸모 있는 변화를 남들보다 늦게 알 수도 있습니다. 새로운 소식은 누구를 통해 듣고 있나요?",
  },
  analytical_rigor: {
    high: "자신 있는 말투보다 과정을 보고 싶어 합니다. 덕분에 오류를 일찍 찾아냅니다. 반대로 작은 선택까지 무거워질 수 있습니다. 최근에 확인한 덕분에 답이 바뀐 적은 언제였나요?",
    low: "모든 단계를 펼쳐 놓지 않아도 판단에 이르고, 남들이 비교하는 동안 움직입니다. 대개는 그것으로 충분합니다. 되돌리기 어려운 결정만큼은 한 번 더 살펴보고 있나요?",
  },
  intuitive_synthesis: {
    high: "이유보다 답이 먼저 떠오르는 일이 많습니다. 어려운 것은 어떻게 그 답에 이르렀는지 보여 주는 일입니다. 떠오른 예감을 날짜와 함께 적어 두고, 나중에 얼마나 맞았는지 확인해 보세요.",
    low: "결론이 떠오르기를 기다리기보다 차근차근 쌓아 올립니다. 그래서 다른 사람이 과정을 따라오고 바로잡아 줄 수 있습니다. 급하거나 어수선한 상황에서는 그럴 시간이 없을 때도 있습니다. 그럴 때는 어떻게 하나요?",
  },
  systems_abstraction: {
    high: "한 가지 사건 뒤에서 그 일을 되풀이하게 만드는 구조를 찾습니다. 같은 문제가 자꾸 돌아올 때 힘이 됩니다. 하지만 오늘 당장 도움이 필요한 사람은 작은 해결책부터 바랄 수 있습니다. 두 가지를 함께 건네고 있나요?",
    low: "지금 앞에 있는 일과 사람, 눈앞의 고장을 다룹니다. 그래서 일이 실제로 진행됩니다. 같은 문제가 세 번째로 돌아왔다면, 한 걸음 물러나 무엇이 그 문제를 만드는지 물어볼 때일 수 있습니다.",
  },
  independent_thinking: {
    high: "모두가 동의한다고 해서 문제가 풀렸다고 여기지 않습니다. 다들 편안하게 틀리고 있을 때 특히 필요한 태도입니다. 물론 자신도 주변도 지칠 수 있습니다. 올해의 이견 가운데 애쓸 만했던 것은 무엇이었나요?",
    low: "경험 많은 사람들의 생각에 무게를 두고, 그 덕분에 오래된 실수를 되풀이하지 않습니다. 중요한 것은 속으로 의문이 들 때입니다. 그럴 때 누구에게 이야기하나요?",
  },
  belief_updating: {
    high: "이미 입 밖에 낸 생각이라도 새로운 근거가 나오면 바꿀 수 있습니다. 그래서 신뢰를 얻기도 하고, 입장이 무엇인지 궁금하게 만들기도 합니다. 무엇 때문에 생각을 바꾸었는지 말해 주면 좋습니다. 가장 최근의 예를 떠올릴 수 있나요?",
    low: "한번 정리한 문제는 충분한 이유가 있어야 다시 꺼냅니다. 주변 사람에게는 믿고 기댈 만한 점입니다. 그렇다면 충분한 이유란 어떤 것일까요? 떠오르는 것이 없다면 그 점도 눈여겨볼 만합니다.",
  },
  creative_originality: {
    high: "늘 하던 방식도 여러 선택지 가운데 하나로 보입니다. 가끔은 잘 돌아가던 것까지 새로 만들게 됩니다. 다음에 새로 만들기 전에, 예전 것이 잘하던 일이 무엇이었는지 먼저 물어보세요.",
    low: "처음부터 다시 만들기보다 있는 것을 더 낫게 다듬습니다. 좋은 작업의 상당수가 그렇게 나옵니다. 한계는 틀 자체가 문제일 때 드러납니다. 아무리 다듬어도 나아지지 않는 것이 있나요?",
  },
  experimentation: {
    high: "이야기를 나누기보다 먼저 해 보는 편입니다. 무슨 일이 있었는지 적어 두기만 한다면 작은 시도에서 빨리 배웁니다. 최근의 시도 가운데 결정으로 이어진 것은 몇 가지인가요?",
    low: "효과가 확인된 방법을 좋아합니다. 시간도 아끼고 다른 사람의 인내심도 아낍니다. 확인된 방법이 없을 때는, 실패해도 부담이 적은 작은 시도가 그 자리를 대신할 수 있습니다.",
  },
  cross_domain_range: {
    high: "남들이 잘 넘지 않는 경계 너머로 생각을 옮깁니다. 뜻밖의 연결이 생기지만, 분야마다 쓸 수 있는 힘은 나뉩니다. 하나를 그만두어야 한다면 무엇이 가장 아쉬울까요?",
    low: "한 분야에 힘을 모으고, 그 안에서 깊이가 쌓입니다. 바깥의 생각은 조금 늦게 닿습니다. 멀리 있는 분야의 사람 한 명을 꾸준히 만나는 것만으로도 균형을 맞출 수 있습니다.",
  },
  aesthetic_sensitivity: {
    high: "제대로 작동하더라도 보기나 듣기에 어긋나면 알아차립니다. 주변 환경과 도구의 영향을 생각보다 크게 받을 수 있습니다. 이 세심함은 어디에서 다른 사람에게 닿고, 어디에서 일을 늦추기만 하나요?",
    low: "잘 작동하면 거의 끝난 것으로 봅니다. 그래서 힘이 알맹이에 모입니다. 다만 겉모습으로 알맹이를 짐작하고 먼저 떠나는 사람도 있습니다. 작업을 대신 살펴봐 줄 사람이 있나요?",
  },
  discipline: {
    high: "내키지 않는 날에도 정해 둔 일을 합니다. 결과는 조용히 쌓입니다. 그런데 이유가 사라진 뒤에도 습관만 남을 수 있습니다. 지금의 습관이 여전히 도움이 되는지 마지막으로 물어본 것은 언제인가요?",
    low: "힘이 고르게 나오기보다 물결처럼 오르내립니다. 높은 물결일 때는 놀라운 일을 해내기도 합니다. 낮은 물결일 때는 기분에 기대지 않는 계획이 필요합니다. 아주 작은 하루치 분량이나 누군가와 정한 날짜가 도움이 됩니다.",
  },
  deep_focus: {
    high: "주변이 사라질 만큼 한 문제 안에 머물 수 있습니다. 어려운 문제는 그곳에서 풀립니다. 연락과 식사, 사람도 그동안 기다립니다. 정말 중요한 일이 생기면 어떻게 부르면 되는지 아는 사람이 있나요?",
    low: "큰 어려움 없이 일과 일 사이를 오갑니다. 자주 끊기는 일에 잘 맞습니다. 조용한 세 시간이 필요한 문제에는 다가가기가 더 어렵습니다. 아직 그 시간을 기다리는 문제는 무엇인가요?",
  },
  detail_orientation: {
    high: "작은 어긋남이 눈에 들어옵니다. 주변 사람은 말하지 않아도 그 점에 기대고 있을지 모릅니다. 여기에 더할 만한 것은, 이번에는 넘어가도 되는 어긋남을 가려내는 힘입니다.",
    low: "윤곽을 먼저 보고, 가장자리는 거친 채로 두어도 괜찮아합니다. 덕분에 큰일이 계속 나아갑니다. 하지만 누군가 다칠 수 있는 가장자리도 있습니다. 그런 부분은 누가 확인해 주나요?",
  },
  perfectionism: {
    high: "끝났다는 말을 쉽게 하지 않습니다. 마지막 손질이 정말 작업을 낫게 하기도 하지만, 그 작업이 필요한 사람에게 닿는 시간을 늦추기도 합니다. 무엇을 보면 이제 멈춰도 된다고 느낄까요?",
    low: "이만하면 됐다고 말하고 손에서 놓을 수 있습니다. 그래서 더 많은 결과물이 세상에 나옵니다. 더 엄격한 기준을 두고 싶은 일이 한 가지 있다면 무엇인가요? 그 하나는 일부러 골라 보세요.",
  },
  execution_speed: {
    high: "마음먹은 뒤 실행하기까지의 간격이 짧습니다. 남들이 준비하는 동안 실제 결과에서 배웁니다. 다만 속도의 대가는 잘 보이지 않습니다. 서두르다 다시 고치러 돌아간 일은 얼마나 잦은가요?",
    low: "필요한 만큼 시간을 들인 뒤에 움직입니다. 그래서 실수가 적습니다. 다른 사람은 그 조용한 시간을 망설임으로 읽을 수 있으니, 언제쯤 준비될지 한마디 해 두면 도움이 됩니다.",
  },
  planning_orientation: {
    high: "첫걸음을 떼기 전에 길을 보고 싶어 합니다. 뜻밖의 일은 줄어들지만, 막상 생기면 더 크게 느껴집니다. 지금 계획에서 짐작으로 채운 부분은 어디인가요? 미리 표시해 두면 바꾸기가 쉬워집니다.",
    low: "일단 시작하면 길이 드러난다고 봅니다. 곧 바뀔 계획에 시간을 많이 쓰지 않습니다. 하지만 함께하는 사람에게는 더 이른 안내가 필요할 수 있습니다. 충분히 미리 알려 주고 있나요?",
  },
  persistence: {
    high: "쉬운 진전이 멈춘 뒤에도 그 자리에 있습니다. 그런 사람이 있어야 끝나는 일이 많습니다. 함께 따라오는 어려운 질문이 있습니다. 어떤 이유라면 떠나도 좋다고 여길까요?",
    low: "잘되지 않는 일은 놓아주고 다른 곳에 힘을 씁니다. 몇 시간이 아니라 몇 년을 아낄 수도 있습니다. 가장 최근에 그만둔 일을 떠올려 보세요. 근거가 있어서였나요, 힘든 한 주 때문이었나요?",
  },
  adaptability: {
    high: "상황이 바뀌면 부탁받기 전에 먼저 맞추어 움직입니다. 위기 때 주변 사람이 기댈 수 있습니다. 어떤 일이 있어도 바꾸지 않는 것이 있나요? 그것이 무엇인지 알아 두면 좋습니다.",
    low: "발밑이 단단할 때 가장 잘 해내고, 다른 사람을 위해서도 그 단단함을 지킵니다. 갑작스러운 변화는 겉으로 보이는 것보다 더 큰 힘이 듭니다. 얼마나 미리 알면 좋은지 주변에 말해 둔 적이 있나요?",
  },
  risk_tolerance: {
    high: "소중한 것을 위해서라면 잃을 가능성도 받아들입니다. 조심스러운 사람이 지나치는 문이 열리기도 합니다. 그 손실을 함께 떠안을 사람이 누구인지, 그 사람도 동의했는지 확인해 보세요.",
    low: "더 얻으려 하기 전에 가진 것을 지킵니다. 덕분에 일어나지 않은 손실이 많지만, 그런 일에는 아무도 고마워하지 않습니다. 오직 조심스러움 때문에 미루고 있는 바람이 하나 있나요?",
  },
  ambiguity_tolerance: {
    high: "결과가 아직 열려 있어도 일할 수 있습니다. 불편함을 없애려고 서둘러 답을 정하지 않습니다. 같은 자리에 있는 다른 사람은 답이 필요할 수 있습니다. 이미 정해진 것이 무엇인지 알려 주고 있나요?",
    low: "다음으로 가기 전에 정리하고 싶어 하고, 모임이 분명해지도록 이끕니다. 아직 정리할 수 없는 문제도 있습니다. 그럴 때는 언제 다시 볼지 날짜를 정해 두는 것이 답을 대신할 수 있습니다.",
  },
  decisiveness: {
    high: "고르고 나면 더는 고르지 않습니다. 덕분에 회의가 일찍 끝납니다. 대가는 중요한 사실이 늦게 도착할 때 드러납니다. 이미 결정한 뒤에 나온 사실은 어떻게 전해 듣나요?",
    low: "충분히 생각할 때까지 선택지를 열어 둡니다. 그래서 더 나은 길을 찾기도 합니다. 다만 결정을 미루는 동안의 부담은 기다리는 사람이 집니다. 지금 기다리고 있는 사람은 누구인가요?",
  },
  social_assertiveness: {
    high: "일찍 말하고, 사람들은 그 생각을 압니다. 흐름을 잃은 모임에는 반가운 일입니다. 말을 꺼내는 데 시간이 필요한 사람은 기회를 놓칠 수도 있습니다. 세 번째로 말해 보면 어떤 일이 생길까요?",
    low: "먼저 듣고, 이유가 있을 때 말합니다. 그래서 한번 꺼낸 말에 무게가 실릴 수 있습니다. 최근에 하지 않고 넘어간 말 가운데 다른 사람이 들었어야 했던 것이 있나요?",
  },
  collaboration: {
    high: "함께 있을 때 생각이 더 나아집니다. 일찍 나누고, 다른 사람도 자연스럽게 참여합니다. 그래도 혼자 문을 닫고 해야 하는 일이 있습니다. 한 주 가운데 오롯이 자신에게만 속한 시간은 언제인가요?",
    low: "혼자일 때 가장 또렷하게 일하고, 틀이 잡히면 다른 사람에게 보여 줍니다. 누가 맡은 일인지 헷갈릴 일이 없습니다. 믿을 만한 한 사람에게 덜 끝난 것 하나를 보여 주면, 놓친 것이 있는지 가볍게 확인할 수 있습니다.",
  },
  leadership_drive: {
    high: "아무도 방향을 잡지 않으면 먼저 나섭니다. 그런 사람을 바라는 모임이 많습니다. 잘 이끄는 일에는 자리를 넘겨주는 순간도 들어 있습니다. 올해 한 걸음 물러난 덕분에 앞에 선 사람은 누구인가요?",
    low: "책임자가 아니어도 충분히 힘을 보탭니다. 덕분에 관심이 일 자체에 머뭅니다. 그래도 어디로 가야 할지 혼자만 보이는 순간이 있을 수 있습니다. 무엇이 있으면 그때 말을 꺼낼 수 있을까요?",
  },
  persuasiveness: {
    high: "설명을 들은 사람이 생각을 바꾸는 일이 많습니다. 재능이면서 책임이기도 합니다. 약한 주장에도 똑같이 통하기 때문입니다. 편하게 아니라고 말해 주는 사람이 곁에 있나요?",
    low: "설득하기보다 직접 하는 쪽을 택합니다. 결과가 말해 주지만, 그 목소리가 늘 충분히 크지는 않습니다. 한 번만 말하고 지나가서 전해지지 못한 생각은 무엇인가요?",
  },
  conflict_tolerance: {
    high: "드러난 의견 차이를 두려워하지 않아 문제에 이름이 붙습니다. 같은 대화를 마친 다른 사람은 흔들렸을 수도 있습니다. 나중에 돌아가 어땠는지 물어보나요?",
    low: "차분한 길을 찾고, 많은 다툼이 시작되기 전에 끝납니다. 그러나 말하지 않은 것이 늘 사라지지는 않습니다. 어려운 삼십 분으로 어려운 한 해를 덜 수 있는 문제가 있나요?",
  },
  mastery_orientation: {
    high: "이만하면 충분한 뒤에도 더 나아지는 일 자체가 보람입니다. 그래서 한 가지 일을 오래 이어 갑니다. 지금 다듬고 있는 솜씨는 여전히 가고 싶은 곳으로 이어지나요?",
    low: "필요한 만큼 배우고 나면 바로 씁니다. 그래서 여러 가지를 할 자리가 남습니다. 그 가운데 충분함을 넘어설 만한 것이 하나 있다면 무엇일까요?",
  },
  achievement_drive: {
    high: "목표를 세우고 그것에 자신을 견줍니다. 어려운 일도 그렇게 해냅니다. 앞의 목표를 채 누리기도 전에 다음 목표가 나타나기 쉽습니다. 올해 끝낸 일은 무엇이고, 잠시 멈추어 돌아보았나요?",
    low: "끝에 상이 없어도 일할 수 있습니다. 그래서 쉽게 꺾이지 않고 쉽게 서두르지도 않습니다. 정말 중요한 일이라면, 눈에 보이는 결승선이 다른 사람의 이해를 도울 수 있습니다.",
  },
  competitiveness: {
    high: "맞수가 있으면 혼자서는 찾지 못했을 힘이 나옵니다. 잘 고른 맞수는 스승과 같습니다. 잘못 고르면 그 사람이 무엇을 할지 대신 정하게 됩니다. 지금 누구와 견주고 있고, 왜 그 사람인가요?",
    low: "일을 그 자체의 기준으로 보고, 다른 사람의 성공에 마음 상하지 않습니다. 함께 일하기 편한 사람입니다. 겨루기를 피할 수 없다면, 이기기 위해 어디까지 할지 미리 정해 두세요.",
  },
  autonomy_need: {
    high: "일하는 방식을 스스로 정할 여지가 필요합니다. 그 여지가 있으면 끝까지 책임집니다. 없으면 좋은 결과도 빌린 것처럼 느껴집니다. 꼭 필요한 자유는 무엇이고, 양보할 수 있는 자유는 무엇인가요?",
    low: "다른 사람이 만든 틀 안에서도 잘 일하고, 그 틀이 유지되도록 돕습니다. 한 달 동안 그 틀이 사라진다면 무엇부터 할까요? 그 답에 스스로 고르고 싶은 것이 담겨 있을 수 있습니다.",
  },
  impact_motivation: {
    high: "하는 일이 누군가에게 변화를 주는지가 중요합니다. 지루한 구간을 지나게 하는 힘입니다. 그러나 효과는 느리고 잘 보이지 않습니다. 도움이 되었다는 것을 무엇으로 알 수 있을까요?",
    low: "열 명에게 닿든 만 명에게 닿든, 일 자체가 충분한 이유가 됩니다. 그래서 일이 정직해집니다. 가끔 그것을 쓰는 사람을 한 명 만나 보면, 일만 보아서는 알 수 없던 것이 보일 수 있습니다.",
  },
  opportunity_sensing: {
    high: "기회가 아직 작을 때 알아차립니다. 그 모두가 자신의 몫은 아닙니다. 지금 한꺼번에 시작한 것은 몇 가지이고, 하나만 남긴다면 무엇을 남길까요?",
    low: "흐름이 분명해질 때까지 기다렸다가 움직입니다. 헛된 출발을 많이 피합니다. 그사이 다른 사람이 먼저 갈 수 있으니, 어느 정도 근거면 충분한지 미리 정해 두면 좋습니다.",
  },
  resourcefulness: {
    high: "있는 것으로 해내고, 그것이 용케 버팁니다. 모자랄 때 사람들이 찾습니다. 하지만 한 주만 쓰려던 임시방편이 몇 해를 가기도 합니다. 이제 제대로 고쳐야 할 것은 무엇인가요?",
    low: "알맞은 도구와 도움을 갖춘 뒤 시작하고 싶어 하며, 그렇게 만든 것은 오래갑니다. 끝내 갖추어지지 않을 때는, 가장 작지만 정직한 형태가 무엇일지 물어보면 도움이 됩니다.",
  },
  proactive_agency: {
    high: "누가 맡기기 전에 문제에 손을 댑니다. 많은 일이 조용히 풀립니다. 가끔은 담당자가 기다린 데 이유가 있었을 수도 있습니다. 먼저 물어보는 편인가요, 나중에 설명하는 편인가요?",
    low: "부탁받지 않으면 맡은 사람에게 두고, 남의 영역을 함부로 넘지 않습니다. 그런데 누구의 것도 아닌 문제도 있습니다. 두 번 이상 그냥 지나친 문제는 무엇인가요?",
  },
};

const TEXT: Partial<Record<Locale, Readonly<Record<AttributeId, Sides>>>> = { "en-US": en, "ko-KR": ko };

export const deepTraitText = (locale: Locale, id: AttributeId, side: keyof Sides): string => (TEXT[locale] ?? en)[id][side];
