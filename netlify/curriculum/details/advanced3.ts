// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "advanced-strategy", lessons 24 to 36.
import type { LessonDetails } from '../../../src/data/portal'

export const advancedDetails3: Record<string, LessonDetails> = {
  'Complex Pawn Endgames': {
    overview: 'Advanced pawn endings reward precise calculation and a feel for hidden resources. In this lesson we work with positions in which the obvious king move is often wrong. The skills gained here improve decisions in every ending that may simplify.',
    topics: ['Corresponding squares', 'Breakthroughs and pawn races', 'Play on both wings', 'Calculating before simplifying'],
    theory: 'Corresponding squares extend the idea of opposition: when one king reaches a certain square, the other must be on its matching square or lose the battle. In pawn races, we count moves, but also check whether promotion comes with check or controls the enemy queening square. Reti\'s famous study shows how a king can pursue two aims at the same time. Before entering a pawn ending, we calculate to a definite result wherever possible.',
    preparation: 'Review opposition, triangulation and the rule of the square. Solve Reti\'s king study before the lesson if you do not know it.',
    homework: 'Solve eight advanced pawn endings and map the corresponding squares in two of them. Play out the positions you misjudged against an engine.',
  },
  'Tempo & Zugzwang': {
    overview: 'In many endings, having to move is a disadvantage. This lesson explains how to gain, lose and save tempi, and how to steer the opponent into zugzwang. The theme connects pawn, minor-piece and rook endings.',
    topics: ['Zugzwang and mutual zugzwang', 'Triangulation', 'Spare pawn moves', 'Waiting moves with pieces'],
    theory: 'In mutual zugzwang, whichever side must move worsens its position, so the entire struggle is about who arrives with the right player to move. Kings, bishops, rooks and queens can lose a tempo, but a knight cannot do so by itself, because it always changes square colour. Spare pawn moves act like savings and should not be spent without reason. A pawn that can move one or two squares gives valuable flexibility.',
    preparation: 'Collect two positions from earlier lessons in which the result depends on who is to move.',
    homework: 'Solve ten zugzwang positions and give the result with each side to move. Check a recent ending of yours and count the spare pawn moves available.',
  },
  'Endgame Defence': {
    overview: 'A difficult ending is not a lost ending until the technique is demonstrated. In this lesson we study the main drawing resources and the attitude needed to use them. You will learn to set practical problems even when the position is objectively poor.',
    topics: ['Fortresses', 'Stalemate resources', 'Active defence and perpetual check', 'Exchanging into theoretical draws'],
    theory: 'A fortress is a position in which the stronger side cannot make progress, even with extra material. Typical examples include some opposite-coloured bishop endings and the draw against a rook\'s pawn with a bishop that does not control the promotion square. Passive defence often fails slowly, so activity is usually worth a pawn. We learn to identify the target position first, then exchange pieces and pawns in order to reach it.',
    preparation: 'Review basic theoretical draws in pawn and rook endings. Bring one lost ending that you think could have been defended better.',
    homework: 'Defend five inferior endings against a partner or engine and record the drawing method you aimed for. Repeat those you lost after studying the solution.',
  },
  'Bishop Endgames': {
    overview: 'Bishop endings look simple, but the colour of each square matters. This lesson compares endings with bishops of the same colour and of opposite colours. We learn the plans that create winning chances and the set-ups that hold.',
    topics: ['Same-coloured bishops', 'Opposite-coloured bishops', 'Pawns fixed on the wrong colour', 'The wrong rook\'s pawn'],
    theory: 'In same-coloured bishop endings, pawns fixed on the bishop\'s own colour are targets and also restrict it. The attacking side combines king activity, zugzwang and a second passed pawn. With opposite-coloured bishops, two connected passed pawns may still be stopped if a secure blockade is formed, while widely separated pawns are more dangerous. A bishop and rook\'s pawn cannot win when the bishop does not control the promotion square and the defending king reaches the corner.',
    preparation: 'Revise good and bad bishops and the principle of two weaknesses. Set up the wrong rook\'s pawn position and find the drawing method.',
    homework: 'Play three same-coloured and three opposite-coloured bishop endings from both sides. State the ideal blockade or breakthrough plan for each.',
  },
  'Knight Endgames': {
    overview: 'Knight endings combine the logic of pawn endings with sudden tactical chances. We study how to coordinate king, knight and passed pawn, and how to use the knight\'s unusual movement to gain or save time. Accuracy is important because the pieces have limited range.',
    topics: ['King activity', 'Outside passed pawns', 'Knight sacrifices and forks', 'Rook\'s pawns against a knight'],
    theory: 'Botvinnik\'s remark that knight endings are pawn endings captures an important truth: an outside passed pawn, a better king or more space often matters in the same way. Knights struggle most against rook\'s pawns, since the edge of the board removes half of their squares. Sacrificing the knight to promote a pawn is a frequent winning method. A knight cannot lose a move on its own, so tempo problems must be solved by the king or pawns.',
    preparation: 'Review outside passed pawns and practise knight routes to the four corners of the board.',
    homework: 'Solve eight knight endings and play two against an engine. Note each fork or sacrifice that changed the result.',
  },
  'Advanced Rook Endgames': {
    overview: 'This lesson extends your knowledge of rook and pawn against rook. We study defensive methods that every tournament player should know and learn how the attacker tries to overcome them. The emphasis is on understanding why the methods work, so you can remember them under pressure.',
    topics: ['The Vancura defence', 'Short-side and long-side defence', 'Checking distance', 'Rook activity against material'],
    theory: 'In many rook endings, the defending king goes to the short side of the pawn, leaving the long side for the rook to give checks from a distance. Usually at least three files between the rook and the pawn are needed for effective checks. The Vancura defence is used against a rook\'s pawn with the attacking rook in front of it: the defending rook attacks the pawn from the side and is ready to give lateral checks. Activity remains the guiding principle.',
    preparation: 'Repeat the Lucena and Philidor positions until you can play them quickly. Review the terms short side and long side.',
    homework: 'Defend the short-side and Vancura positions five times each against an engine. Draw the key set-up of both from memory.',
  },
  'Multi-Pawn Rook Endgames': {
    overview: 'Practical rook endings usually contain several pawns, and exact theory gives way to principles. In this lesson we learn to choose between activity, material and structure. Positions from master games show how small improvements accumulate.',
    topics: ['Four pawns against three on one side', 'Outside passed pawns', 'Attacking weak pawns', 'Activity or pawn-grabbing'],
    theory: 'With all the pawns on one side, four against three often offers good drawing chances, especially if the defender has a healthy structure with pawns on f7, g6 and h5. An additional passed pawn on the other wing gives greater winning chances, and the attacking rook is generally best behind it. An active rook that ties the opponent to defence may fully compensate for a pawn. The king should join before pawns are pushed without preparation.',
    preparation: 'Review rook placement behind passed pawns and the principle of two weaknesses. Bring a rook ending from your own games.',
    homework: 'Play four against three from both sides. Analyse one classic rook ending and write down the purpose of every rook move in the critical phase.',
  },
  'Queen Endgames': {
    overview: 'Queen endings can last a long time and change quickly. King safety, checks and advanced pawns often matter more than the number of pawns. This lesson provides clear priorities for positions that may otherwise seem confusing.',
    topics: ['Centralising the queen', 'Sheltering the king', 'Advancing a passed pawn', 'Perpetual-check defence'],
    theory: 'A centralised queen controls checks, supports the passed pawn and limits the enemy queen. The most advanced passed pawn is frequently more important than an extra pawn, because the queen can escort it without help from the king. The attacker looks for a shelter or for a chance to answer a check with an exchange or a counter-check. The defender keeps the queen active and seeks perpetual check from a distance. In queen and pawn against queen, the defending king\'s best area depends on the pawn.',
    preparation: 'Review queen against a pawn on the seventh rank. Identify the safest king shelter in three queen endings.',
    homework: 'Play two queen endings from both sides. Mark each check that improved the queen and each check that only helped the opponent\'s king.',
  },
  'Endgame Conversion': {
    overview: 'The step from middlegame to ending is where many advantages are won or lost. This lesson brings together the endgame theory from the module and applies it to real decisions. We practise recognising the right ending and playing it with purpose.',
    topics: ['Choosing when to simplify', 'Comparing possible endings', 'Activating the king in time', 'Finishing accurately'],
    theory: 'Before exchanging, we compare the endings that may arise and ask which pieces suit the structure. A small advantage may be decisive with knights but not with opposite-coloured bishops, for example. The king should start moving as soon as the danger of mate has decreased. We aim to create a second weakness, restrict counterplay and enter a known position when it is clearly favourable. Concentration matters most when the win appears easy.',
    preparation: 'Select one middlegame from your games with several possible exchanges and evaluate each resulting ending.',
    homework: 'Convert four better endings against an engine with a clock. Write the plan before starting and compare it with what actually happened.',
  },
  'Master Game Analysis': {
    overview: 'Master games contain lessons in every phase, but only if we study them actively. In this lesson we play through a carefully selected game, stopping to predict the next move and explain it. The purpose is to compare thinking, not to guess correctly every time.',
    topics: ['Active prediction', 'Understanding critical decisions', 'Comparing plans', 'Extracting practical lessons'],
    theory: 'When studying a game, we look for the moments when its character changes: a structural decision, an exchange, a sacrifice or a change of plan. We formulate our own candidate moves before looking at the continuation, then examine the difference in reasoning. Annotations by the players are especially valuable because they describe doubts as well as solutions. A short written conclusion turns an impressive game into something we can apply.',
    preparation: 'Choose a master whose style interests you and play through one game without an engine or annotations.',
    homework: 'Analyse two annotated games with the guess-the-move method. For each, write three lessons and one position to add to your training file.',
  },
  'Psychology of Competitive Chess': {
    overview: 'Chess performance depends on emotion and energy as well as knowledge. This lesson provides practical tools for tournament play. We talk openly about pressure, disappointment and confidence, and build routines that can be used before, during and after a game.',
    topics: ['Managing nerves', 'Recovering after a loss', 'Concentration in long rounds', 'Building a pre-game routine'],
    theory: 'Some tension is normal and can improve focus, but too much narrows attention. Breathing slowly, returning to the thinking process and concentrating on the next decision help to restore control. Many errors occur just after the situation changes, whether for better or worse, so we pause after surprises. A short reset routine following a loss prevents one result from affecting the next. Sleep, food, movement and arrival time are part of preparation.',
    preparation: 'Think about one game in which emotion influenced your decisions. Write down what happened before and after the key moment.',
    homework: 'Create a personal pre-game checklist and a five-minute reset routine. Use them in three serious games and record what helped.',
  },
  'Independent Game Analysis & Creative Thinking': {
    overview: 'Long-term improvement depends on your ability to learn from your own games. This lesson teaches a complete analysis method and gives space for original ideas. You will use the engine as a source of questions, not as a replacement for thinking.',
    topics: ['Annotating without an engine', 'Finding recurring mistakes', 'Using computer analysis wisely', 'Searching for original ideas'],
    theory: 'We start by recording what we thought during the game, then analyse the critical moments independently. Only after that do we compare our conclusions with an engine. Each important error is classified by its cause, such as calculation, evaluation, knowledge, time or psychology, and patterns across many games determine what to train. Creative work includes looking for unusual plans and testing them honestly instead of rejecting them immediately.',
    preparation: 'Bring one recent long game with your thoughts written at five important moments, without engine notes.',
    homework: 'Annotate three games using the full method. Build a table of mistakes by category and choose one training goal for the next month.',
  },
  'Advanced Performance Assessment': {
    overview: 'The final lesson measures the full range of your abilities and looks ahead. It combines a serious game, demanding test positions and a detailed discussion. You will finish the programme with a clear understanding of your strengths and a practical route towards your competitive goals.',
    topics: ['A serious assessment game', 'Calculation and strategy tests', 'Endgame and time-management review', 'A long-term tournament plan'],
    theory: 'We assess calculation, positional judgement, opening understanding, endgame technique, time use and emotional control. Each area is considered through concrete evidence from the game and test positions, not by result alone. A good long-term plan contains a small number of priorities, regular serious games, a method of analysis and time for rest. Goals based on habits, such as weekly analysis, are more dependable than goals based only on rating.',
    preparation: 'Gather your analysis files, repertoire notes and five representative games. Write down your competitive goals for the coming year.',
    homework: 'Complete a written review of the assessment game and agree on a three-month plan with your coach. Schedule the first tournament, training sessions and progress check.',
  },
}
