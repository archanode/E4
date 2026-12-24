// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "advanced-strategy", lessons 1 to 12.
import type { LessonDetails } from '../../../src/data/portal'

export const advancedDetails1: Record<string, LessonDetails> = {
  'Tactical Restriction & Interference': {
    overview: 'Not every tactic begins with a capture. This lesson explores combinations built on restriction, in which enemy pieces lose their lines, squares and freedom. We examine how a single quiet or surprising move can disconnect defenders and make a stable position collapse.',
    topics: ['Interference between defenders', 'Domination and trapped pieces', 'Quiet restricting moves', 'Combining restriction with direct threats'],
    theory: 'Interference places a piece on a square where the lines of two defenders cross, so that neither can do its job. Domination means controlling every useful square of an enemy piece, often a knight on the edge or a queen that has strayed too far. These ideas reward players who ask not only what a piece attacks, but which squares it depends on. We learn to map the duties and escape squares of each defender before calculating.',
    preparation: 'Review deflection and overloading. In three positions, mark every square available to the opponent\'s least mobile piece.',
    homework: 'Solve ten problems on interference, trapping and domination without moving the pieces. Find one example from your own games where a piece could have been trapped.',
  },
  'Hidden Threats & X-Ray Tactics': {
    overview: 'Strong tactical players notice relationships that are not yet visible. In this lesson we train awareness of lines that run through other pieces and of threats that appear only after a quiet move. The goal is to detect danger and opportunity one step earlier.',
    topics: ['X-ray attack and defence', 'Batteries on files and diagonals', 'Quiet moves with a double purpose', 'Discovered ideas'],
    theory: 'An X-ray acts through another piece: a rook may defend a companion through an enemy rook, or a queen may press on a target hidden behind a blocker. Batteries gather force on a line, and the order of the pieces determines which captures are possible. Quiet moves are hard to find because they contain no immediate check or capture, yet they can create two threats at once. We practise asking what would happen if a given piece disappeared.',
    preparation: 'Take two middlegame positions and list all the lines on which a queen, rook or bishop faces an enemy piece, even with blockers between them.',
    homework: 'Solve twelve exercises that include a quiet move or an X-ray idea. For each, write the threat created and why the opponent cannot meet everything.',
  },
  'Tactical Manipulation': {
    overview: 'Sometimes a combination almost works, and the task is to make it work. This lesson studies how to prepare tactics by guiding enemy pieces to unfavourable squares. We pay close attention to move order, since the same moves in a different sequence may lead to a different result.',
    topics: ['Decoys and deflections in combination', 'Overloading a defender', 'Move-order finesses', 'Creating tactical conditions'],
    theory: 'We start from the ideal final position and work backwards, asking what is preventing it. A defender can then be lured away, overloaded with a second task or blocked. Changing the move order may remove a defensive option, insert a useful check or avoid an in-between move. This method of comparing the desired position with the real one turns intuition into a repeatable process.',
    preparation: 'Revise the motifs from lessons 1 and 2. For two unsuccessful combinations from your games, write down exactly what prevented them from working.',
    homework: 'Solve ten combinations and test at least one alternative move order for each. Explain in writing why the correct sequence is necessary.',
  },
  'Forcing Sequences & Combinations': {
    overview: 'Forcing play reduces the opponent\'s options and lets us see further ahead. In this lesson we build longer combinations out of familiar motifs and learn to maintain accuracy from the first move to the last. Examples come from practical games in which one inaccuracy would have changed the result.',
    topics: ['Checks, captures and threats', 'Linking several motifs', 'Finding every defensive reply', 'Choosing the precise move order'],
    theory: 'The most forcing move is not always the best, but it should be considered first. We calculate each branch until the forcing sequence ends, then judge the position. It is essential to examine the opponent\'s own forcing replies, particularly captures with check and counter-threats. Many combinations contain a pause, a calm move in the middle that maintains all the threats. Recognising where the sequence stops being forced prevents false assumptions.',
    preparation: 'Solve five combinations of three to five moves and write the complete solution, including the main defensive tries.',
    homework: 'Complete twelve multi-motif exercises with a clock, allowing up to ten minutes each. Review the errors and classify them as a missed defence, a wrong order or a misjudged final position.',
  },
  'Sacrificial Attacks': {
    overview: 'Sacrificing for an attack requires courage, but also clear judgement. This lesson studies the classic sacrifices against the castled and uncastled king and the conditions that make them sound. We examine successful and unsuccessful examples with equal care.',
    topics: ['Sacrifices on h7 and g7', 'Breakthroughs on f7 and e6', 'Counting attackers and defenders', 'Judging compensation'],
    theory: 'Typical sacrifices follow recognisable requirements. On h7, the attacker usually needs access for the queen and knight and control over escape squares. Sacrifices on e6 and f7 often target a king that is still in the centre. A double bishop sacrifice removes the pawn shield but needs heavy pieces ready to join. We evaluate how many attackers can arrive, how quickly the defenders can return, and whether we have at least a draw if the attack falls short.',
    preparation: 'Review attacking principles and typical mating patterns. Prepare one game in which you considered a sacrifice but did not play it.',
    homework: 'Analyse four classic attacking games and state the conditions that justified each sacrifice. Test your own candidate sacrifice against the best defence.',
  },
  'Tactical Accuracy & Hidden Resources': {
    overview: 'In sharp positions, the player who checks one more detail often wins. This lesson develops precision and scepticism. You will search for hidden resources for both sides and learn to question combinations that look too good to be true.',
    topics: ['Defensive resources', 'Stalemate and perpetual-check tricks', 'In-between moves', 'Testing your own combinations'],
    theory: 'A useful habit is to solve the position a second time from the opponent\'s side. Common oversights include a piece returning to defend, a capture with check, a counter-sacrifice, an escape square that has just been opened and a stalemate idea in a lost position. We study refutations as carefully as solutions, because identifying why a line fails strengthens calculation. The lesson also covers when to accept a safe advantage in place of a risky brilliant line.',
    preparation: 'Select three tactical errors from your own games and identify which resource was overlooked.',
    homework: 'Solve ten positions in which the obvious move is wrong. For each, give both the tempting move with its refutation and the correct solution.',
  },
  'The E4 Thinking Process': {
    overview: 'A reliable thinking process protects you from impulsive moves and wasted time. In this lesson we introduce the academy\'s five-step method and practise it in quiet, tactical and critical positions. The aim is a flexible routine that supports your judgement without slowing it down.',
    topics: ['Understanding the opponent\'s idea', 'Assessing the position', 'Selecting candidate moves', 'Calculating and verifying'],
    theory: 'The process begins with the opponent\'s last move: what does it threaten, allow or abandon? A brief assessment then identifies the most important feature of the position. We select a small number of candidate moves, calculate the most forcing ones first and compare the final positions. The last step is a safety check before playing. In simple positions these stages take a few seconds, while critical ones deserve the complete process.',
    preparation: 'Record your thoughts on five moves from a recent game. Compare them with the five steps and note which was most often missing.',
    homework: 'Play two long games using the method and write brief notes at three key moments in each. Review whether errors came from the evaluation, the candidate list or the calculation.',
  },
  'Calculation Trees': {
    overview: 'Complicated positions become manageable when the analysis has a clear shape. This lesson teaches you to organise variations into a tree, decide which branches deserve attention and avoid circling back over the same moves. We work aloud so that your thinking can be examined and improved.',
    topics: ['Choosing candidate moves', 'Main lines and side branches', 'Pruning weak variations', 'Comparing results'],
    theory: 'A calculation tree starts with candidate moves and divides at each meaningful reply. The idea of examining each branch methodically is well known from Kotov\'s work, though practical players also return to a line when they discover a new idea. We look for forcing replies first and cut a branch once a clear refutation is found. Elimination is another useful tool: if all alternatives lose, the remaining move must be played, even if its outcome is not fully clear.',
    preparation: 'Choose one complex position and list the candidate moves for both sides, without calculating them yet.',
    homework: 'Draw a written tree for four complex positions, limiting yourself to fifteen minutes each. Compare it with the solution and mark branches that were missing or unnecessary.',
  },
  'Deep Calculation & Visualisation': {
    overview: 'Deep calculation depends on seeing the board clearly after several moves. In this lesson we strengthen visualisation with exercises that gradually increase in length. We also learn how to preserve accuracy when the position in our mind begins to blur.',
    topics: ['Blindfold exercises', 'Stepping-stone positions', 'Tracking changed squares and lines', 'Calculating studies'],
    theory: 'A stepping stone is an intermediate position that we fix clearly in the mind before continuing. After each imagined move, we update what has changed: the vacated square, the opened line and the piece that has lost protection. A common error is the retained image, in which a piece is remembered on a square it has already left. Endgame studies are ideal training because they have few pieces, precise solutions and unusual ideas.',
    preparation: 'Practise naming the colour of random squares and following a ten-move game without a board.',
    homework: 'Spend fifteen minutes on visualisation four times during the week. Solve five studies without moving the pieces and write down every variation you considered.',
  },
  'Evaluation of Resulting Positions': {
    overview: 'A long variation is useful only if we judge its end correctly. This lesson links calculation with evaluation. We compare lines that lead to different kinds of position and practise choosing between material, activity, structure and safety.',
    topics: ['Knowing when to stop calculating', 'Assessing unbalanced positions', 'Comparing different outcomes', 'Avoiding wishful thinking'],
    theory: 'We stop when the forcing moves have ended and no immediate tactic changes the assessment. The final position is then judged by king safety, material, activity, structure and the ease of play for each side. Some positions are objectively equal but much harder for one player to handle, which matters in practice. Bias is a frequent problem: we tend to overvalue lines we have worked hard to find. Stating the opponent\'s best plan is a good correction.',
    preparation: 'Evaluate four unclear positions in writing, giving both the assessment and the main reason.',
    homework: 'Take three critical moments from your games, calculate two alternatives for each and compare the final positions. Check your conclusions with an engine only at the end.',
  },
  'Intuition & Calculated Risk': {
    overview: 'Calculation and intuition support each other. In this lesson we examine how experienced players use patterns to narrow their choices and when they accept uncertainty. You will learn to take risks deliberately, not emotionally.',
    topics: ['Pattern-based intuition', 'Practical chances', 'Risk according to the situation', 'Recognising unreliable instincts'],
    theory: 'Intuition is stored experience: familiar structures and motifs suggest a move before we have calculated it. It is most reliable in positions similar to those we have studied and least reliable in unusual tactical situations. A calculated risk has a clear benefit, a known worst case and a reason connected to the position, the clock or the tournament. Long-term sacrifices, for example, may be correct even though they cannot be calculated to the end.',
    preparation: 'Find two decisions in your games that were made mainly by instinct. Consider whether similar patterns supported them.',
    homework: 'Look at twenty positions for one minute each, write your first choice, then analyse for ten minutes. Compare the results and note the types of position in which your instinct was reliable.',
  },
  'Critical Moments & Time Management': {
    overview: 'Most games turn on a small number of decisions. This lesson teaches you to recognise those moments and give them the time they deserve. We also examine clock habits and develop practical ways of handling time pressure.',
    topics: ['Identifying critical moments', 'Planning time by phase', 'Playing routine moves efficiently', 'Decisions in time trouble'],
    theory: 'A moment is usually critical when the structure is about to change, a major exchange is possible, a forcing sequence begins, or a plan must be chosen that cannot easily be reversed. Time should be invested there and saved in positions with an obvious or natural move. We work with simple checkpoints suited to the time control. In time trouble, safe and active moves are more valuable than perfect ones, and preparation during the opponent\'s time becomes important.',
    preparation: 'Bring a recorded game with clock times if possible. Mark the three moves on which you spent longest.',
    homework: 'Play two games while writing down the remaining time every ten moves. In the review, identify the critical moments and compare them with where your time was actually spent.',
  },
}
