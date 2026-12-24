// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "intermediate-tactics", lessons 13 to 24.
import type { LessonDetails } from '../../../src/data/portal'

export const intermediateDetails2: Record<string, LessonDetails> = {
  'Strategic Exchanges': {
    overview: 'Many players exchange pieces without asking who benefits. This lesson treats every exchange as a strategic decision. We develop a short set of questions to ask before trading, and apply them to positions where one exchange changes the assessment completely.',
    topics: ['When to exchange and when to keep tension', 'Simplifying with an advantage', 'Trading bad pieces for good ones', 'Exchanging a key defender'],
    theory: 'When ahead in material, we usually exchange pieces, not pawns; when behind, we do the opposite. The cramped side benefits from exchanges, and the side with an attack normally avoids them. We compare the pieces that remain, not just those that leave the board, because a successful trade improves what is left. Exchanging the defender of a weak colour complex or an important square can be worth more than a pawn. Every recapture also changes the structure or activity.',
    preparation: 'Choose two exchanges from your recent games. For each, write which side benefited and what remained on the board.',
    homework: 'Analyse five positions and decide for each possible exchange whether to accept, avoid or prepare it. Play one game in which you explain each trade in your notes.',
  },
  'Central Structures': {
    overview: 'The centre shapes the whole board. This lesson compares different types of centre and shows how each one suggests a plan. You will learn to handle tension patiently and to recognise when a flank attack is justified.',
    topics: ['Open and closed centres', 'Fixed and fluid centres', 'Maintaining pawn tension', 'Linking the centre with wing play'],
    theory: 'In an open centre, development and king safety come first, because lines are ready for attack. A closed centre slows the game and allows play on the wings, usually on the side where our pawn chain points. In a fluid centre, the option to advance or exchange is itself a strength, so releasing tension too soon may help the opponent. The well-known principle that a flank attack is best met by action in the centre explains many typical plans.',
    preparation: 'Look at the central pawns in the openings you play most. Classify each centre as open, closed, fixed or fluid.',
    homework: 'Find one model game for two different centre types and summarise the winner\'s plan in three sentences. In a training game, wait to resolve central tension until you can say why.',
  },
  'Pawn Breaks & Dynamic Play': {
    overview: 'Quiet manoeuvring prepares the position, but a pawn break changes it. In this lesson we study how breaks open files, free cramped pieces and undermine pawn chains. We focus on preparation and timing, since a correct break played too early can fail.',
    topics: ['Recognising typical pawn breaks', 'Preparing a break', 'Undermining a pawn chain', 'Judging the resulting position'],
    theory: 'A pawn break is an advance that contacts enemy pawns and offers to open lines. Classic examples include c5 and f6 against a White pawn chain on d4 and e5, or f4 and f5 to increase pressure on the kingside. We prepare a break by placing rooks and minor pieces on the lines that will open. Before playing it, we ask whose pieces will be more active afterwards and whose king will be more exposed. Preventing the opponent\'s break is often just as important.',
    preparation: 'For each opening in your repertoire, write down one pawn break for both sides.',
    homework: 'Solve five exercises in which the solution is a pawn break. Review a recent game and find one break that you or your opponent could have played sooner.',
  },
  'Positional Evaluation': {
    overview: 'Before we can make a good plan, we must know what is happening. This lesson gives you a consistent method for assessing positions. We evaluate the same position as a group, compare our reasoning, and learn how different factors balance one another.',
    topics: ['Material and king safety', 'Piece activity', 'Pawn structure and space', 'Reaching an overall judgement'],
    theory: 'We separate static factors, such as material and structure, which last, from dynamic factors, such as development, initiative and an exposed king, which can disappear. A side with dynamic advantages should act quickly, while a side with static advantages can take its time. King safety normally comes first, followed by material and activity. The final judgement should be a clear statement, such as slightly better for White because of the safer king and better knight, and not just a number.',
    preparation: 'Evaluate two positions from your own games in writing before checking them with an engine or coach.',
    homework: 'Assess ten positions using the five factors and write a one-sentence conclusion for each. Mark the ones where your view differs from the engine and look for the reason.',
  },
  'Strategic Planning': {
    overview: 'A plan does not need to be long to be useful. In this lesson we turn an evaluation into a sequence of purposeful moves. You will learn to choose a realistic target, involve the right pieces and stay flexible when your opponent reacts.',
    topics: ['Choosing a target', 'Improving the worst piece', 'Short-term and long-term plans', 'Adapting to the opponent'],
    theory: 'A plan begins with a feature of the position: a weak pawn, an open file, a strong square or an unsafe king. We then ask which pieces should take part and what the opponent is trying to do. Short plans of three to five moves are more practical than elaborate ones, and each should be tested tactically before it is played. When there is no clear target, improving the least active piece is a dependable plan. We also learn to change direction when the position changes.',
    preparation: 'Select one quiet position from your games and write down a plan for each side, with the reason behind it.',
    homework: 'Analyse an annotated strategic game and pause at three moments to propose a plan before reading on. Play one long game and record your plan every ten moves.',
  },
  'Calculation & Decision-Making': {
    overview: 'Accurate calculation connects ideas with results. This lesson builds a routine that keeps your thinking organised, even when the position is complicated. We calculate without moving the pieces and learn to stop at the right moment and judge the outcome.',
    topics: ['Selecting candidate moves', 'Forcing moves first', 'Visualising without touching the pieces', 'The final safety check'],
    theory: 'We begin by listing two to four candidate moves, then examine checks, captures and threats first because they limit the opponent\'s choices. For each line, we look for the opponent\'s best answer, not the one we hope for. Calculation should continue until the position is quiet enough to assess. Before playing, a final safety check looks for a simple refutation, such as a check or a loose piece. This routine takes time at first but soon becomes natural.',
    preparation: 'Solve five puzzles entirely in your head and write down the full line, including the opponent\'s best defence.',
    homework: 'Complete fifteen calculation exercises of two to four moves without moving pieces. In your next long game, note where you spent the most time and whether it was worthwhile.',
  },
  'Opening Repertoire': {
    overview: 'An opening repertoire should help you reach positions that you understand. This lesson guides you in choosing openings that suit your style and time for study. We concentrate on the purpose of each move and the middlegames that follow, so that you can cope when your opponent leaves the main line.',
    topics: ['Choosing openings by style', 'A compact repertoire for White', 'Reliable answers to e4 and d4', 'Typical traps and plans'],
    theory: 'A practical repertoire includes one main system as White and one dependable defence against each of the most common first moves. For every opening we learn the pawn structure, the best squares for the pieces, one or two typical breaks and the main tactical dangers. Openings that lead to similar structures reduce the amount to learn. Move-order details matter, but knowing why a move is played lets you find good replies to unexpected ideas.',
    preparation: 'List the openings you have played in your last ten games, with the results and how comfortable you felt in each.',
    homework: 'Create a one-page summary for one White opening and one Black defence, with key moves, plans and traps. Play three games with each and update your notes.',
  },
  'Passed Pawn Strategy': {
    overview: 'Passed pawns become more powerful as the game moves towards the endgame. In this lesson we learn how to create them, when to push them and how they can distract the enemy pieces. We also practise the skill of stopping them.',
    topics: ['Creating a passed pawn', 'Supporting and advancing it', 'The outside passed pawn', 'Building a blockade'],
    theory: 'A passed pawn has no enemy pawn in front of it on its own file or on the neighbouring files. A majority creates one by advancing the pawn that has no opponent on its file first. Rooks usually belong behind passed pawns, whether they are our own or the opponent\'s. An outside passed pawn can draw the enemy king away so that ours can win pawns elsewhere. The best blockader is a knight or bishop, since a queen or rook is too valuable to tie down.',
    preparation: 'Revise the rule of the square and key squares. Look for a pawn majority in one of your games and decide how it could have become a passed pawn.',
    homework: 'Play out three positions with a passed pawn from both the attacking and the defending side. Solve ten puzzles on promotion and breakthrough.',
  },
  'Pawn Endgame Technique': {
    overview: 'King-and-pawn endings are the foundation of all endgames, because any exchange may lead to one. This lesson goes beyond basic opposition and introduces techniques that decide close games. Exact calculation is essential, since a single tempo can change the result.',
    topics: ['Direct and distant opposition', 'Triangulation', 'Pawn breakthroughs', 'Deciding when to simplify'],
    theory: 'Distant opposition applies the same principle when three or five squares separate the kings. Triangulation loses a move by taking three steps to reach a square that could be reached in fewer, leaving the opponent to move at the wrong moment. A breakthrough sacrifices one or more pawns to create an unstoppable passed pawn, as in the classic example with three pawns against three. Before exchanging the last pieces, we calculate the pawn ending to a clear result.',
    preparation: 'Review key squares and basic opposition. Try the position with three pawns on the fifth rank against three on the seventh, with White to move.',
    homework: 'Solve eight pawn-ending studies in writing. Play two of them against a computer from the winning side until you succeed without errors.',
  },
  'Essential Rook Endgames': {
    overview: 'Rook endings appear more often than any others, so a little knowledge brings many points. We learn two essential positions in depth and then the principles that guide less clear endings. You will practise both winning and holding the draw.',
    topics: ['The Lucena position', 'The Philidor position', 'Rooks behind passed pawns', 'Cutting off the king'],
    theory: 'In the Lucena position, the stronger side has a pawn on the seventh rank with its king in front, and wins by building a bridge with the rook on the fourth rank. In the Philidor position, the defender keeps the rook on the third rank from its own side until the pawn advances, then goes behind to check from a distance. An active rook is often more important than a pawn. Cutting the enemy king off by files or ranks frequently decides the result.',
    preparation: 'Revise passed-pawn principles. Set up a rook and pawn against a rook and try to win before learning the method.',
    homework: 'Play the Lucena position five times as the winning side and the Philidor five times as the defender. Write the key steps of both from memory.',
  },
  'Minor Piece & Queen Endgames': {
    overview: 'Endings with minor pieces and queens each follow their own logic. This lesson introduces the most useful ideas and compares them, so you know what to aim for when exchanging pieces. We combine essential theory with practical positions.',
    topics: ['Bishops of the same and opposite colours', 'Bishop against knight', 'Queen against an advanced pawn', 'Perpetual check'],
    theory: 'Opposite-coloured bishops often allow a draw even when one side is a pawn or two ahead, because the defender can blockade on the colour that the other bishop cannot control. Bishops are better with pawns on both wings, while knights prefer play on one side. A queen normally beats a pawn on the seventh rank, but a rook\'s or bishop\'s pawn supported by its king may draw when the attacking king is far away. In queen endings, king shelter and perpetual check are central.',
    preparation: 'Review good and bad bishops from lesson 10. Consider which minor piece you would prefer in three given pawn structures.',
    homework: 'Practise queen against a pawn on the seventh rank with a central pawn and then with a rook\'s pawn. Solve six minor-piece endings and state the winning or drawing idea.',
  },
  'Performance Assessment': {
    overview: 'The course ends with an honest look at your progress. You will play a long game and solve a set of positions covering tactics, strategy and endings. Together we compare the results with your starting level and prepare the next step in your development.',
    topics: ['A full-length assessment game', 'Test positions from each module', 'Detailed review with a coach', 'A personal improvement plan'],
    theory: 'The assessment examines how well you connect the skills from the course: recognising tactics, evaluating positions, forming plans and converting endings. In the review we classify mistakes as tactical, positional, technical or time-related, because each type needs a different kind of training. We also note your strengths, since a good plan builds on them. The final plan balances solving, playing and analysis in a way that fits your week.',
    preparation: 'Choose two of your best and two of your worst recent games. Read your summaries from all four modules and prepare questions for your coach.',
    homework: 'Analyse the assessment game yourself before looking at the coach\'s notes, then compare them. Follow your personal plan for four weeks and record what you complete.',
  },
}
