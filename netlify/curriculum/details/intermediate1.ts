// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "intermediate-tactics", lessons 1 to 12.
import type { LessonDetails } from '../../../src/data/portal'

export const intermediateDetails1: Record<string, LessonDetails> = {
  'Tactical Pattern Recognition': {
    overview: 'Knowing the basic tactics is one thing; seeing them during a game is another. This lesson turns pattern knowledge into a habit. We solve positions without being told the theme, discuss the clues that pointed to the solution, and build a short scan that you can use on every move.',
    topics: ['Forks, pins and skewers in real positions', 'Discovered and double checks', 'Loose and overloaded pieces', 'Scanning for tactical signals'],
    theory: 'Tactics rarely appear by chance. They arise from loose pieces, an exposed king, pieces lined up on the same file or diagonal, or a defender with too many duties. A double check is especially powerful because the king must move, whatever else is attacked. We study how two simple motifs combine, for example a pin that makes a fork possible, and learn to examine checks, captures and threats in that order.',
    preparation: 'Solve ten mixed puzzles at a comfortable level and write down the signal that helped you find each one. Bring any you could not solve.',
    homework: 'Complete twenty mixed-theme puzzles over the week, taking at least two minutes on each before answering. Check one of your own games for tactics missed by both players.',
  },
  'Principles of Attack': {
    overview: 'An attack succeeds when it is built on real advantages. In this lesson we look at when to attack, where to attack and how to bring enough pieces to the scene. Model games show the difference between a well-prepared assault and a premature one.',
    topics: ['Conditions for a successful attack', 'Counting attackers and defenders', 'Opening lines', 'Keeping the initiative'],
    theory: 'Before attacking, we look for a lead in development, more space, a weakened king or a local majority of pieces. A secure centre is important, because the classic answer to a wing attack is a counter-blow in the centre. Lines are opened by pawn advances, exchanges or sacrifices, and each new attacker should join with a threat if possible. As a general guide, an attack needs more active attackers than there are defenders nearby.',
    preparation: 'Choose one of your games in which you attacked the king. Count your attackers and the opponent\'s defenders at the key moment.',
    homework: 'Analyse one short attacking game by a strong player and note the move on which each piece joined the attack. Solve ten puzzles on attacking the castled king.',
  },
  'Exploiting King Weaknesses': {
    overview: 'A castled king looks safe, but every pawn move and missing defender leaves a mark. This lesson teaches you to recognise those marks and choose the right method to exploit them. We work from typical positions so that the ideas can be used in your own games.',
    topics: ['Weakened pawn shields', 'Dark-square and light-square weaknesses', 'The bishop sacrifice on h7', 'Rook lifts and back-rank ideas'],
    theory: 'When the g-pawn moves, the squares f6 and h6, or f3 and h3, become weak, especially if the fianchettoed bishop has been exchanged. The classic sacrifice on h7 usually needs a knight ready for g5, a queen able to reach the h-file, and the defender unable to cover the key squares. A rook lift brings a rook to the third rank and across to the attack. A king with no escape square is always at risk on the back rank.',
    preparation: 'Review the back-rank mate and queen-with-helper patterns. Look at a castled position and list what changes if the g-pawn or h-pawn moves.',
    homework: 'Study three examples of the sacrifice on h7, including one in which it fails, and explain the difference. Solve ten puzzles based on weak kings.',
  },
  'Opposite-Wing Attacks': {
    overview: 'Castling on opposite sides creates some of the most exciting positions in chess. Both players can throw pawns forward without exposing their own king, so time becomes the most valuable resource. We learn how to judge the race and how to make every move count.',
    topics: ['Pawn storms', 'Opening files against the king', 'Counting tempi in a race', 'Combining attack with defence'],
    theory: 'In these positions, pawns act as battering rams that open files for the rooks. A defender who has already moved a pawn in front of the king gives the attacker a hook, a target that helps to open lines sooner. We compare how many moves each side needs to create a serious threat, and learn that one precise defensive move can be worth more than another attacking move. Exchanging queens often ends the race and favours the side with the better structure.',
    preparation: 'Look at one game with opposite-side castling. Decide which side was faster and mark the first file that was opened.',
    homework: 'Play two training games from a position with opposite-side castling, one from each side. Write down the moment when you felt your attack was ahead or behind.',
  },
  'Advanced Tactical Motifs': {
    overview: 'With the basic motifs secure, we add ideas that make combinations possible. These tactics often begin with a surprising move that changes the role of an enemy piece. We learn each motif on its own and then in combinations of two or three moves.',
    topics: ['Deflection and decoy', 'Removing the defender', 'Clearance', 'The in-between move'],
    theory: 'Deflection forces a piece away from an important duty, while a decoy draws it to a harmful square. Removing the defender eliminates a protecting piece, often by an exchange or sacrifice. Clearance vacates a square or line for another piece. The in-between move, or zwischenzug, interrupts an expected sequence with a stronger threat, which is why we never assume that a recapture is automatic.',
    preparation: 'Revise overloaded pieces from lesson 1. For three positions, name the job of every defending piece before looking for a tactic.',
    homework: 'Solve five puzzles for each motif and describe the idea in one sentence before moving any pieces. Find one position where an automatic recapture would be a mistake.',
  },
  'Defence & Counterattack': {
    overview: 'Every player has to defend difficult positions, and doing it well saves many points. In this lesson we replace panic with a method. You will learn to find the opponent\'s strongest threat, reduce the attacking force and notice when the attack has run out of energy.',
    topics: ['Staying objective under pressure', 'Exchanging attacking pieces', 'Returning material', 'Choosing the moment to counterattack'],
    theory: 'Good defence is economical: we meet the threat with as few concessions as possible. Exchanging the opponent\'s most active piece, especially the queen, usually reduces the danger. If we are ahead in material, giving some back to break the attack is often the simplest solution. A counterattack works best in the centre or when the attacker has left weaknesses behind. We also practise finding the only move in critical positions.',
    preparation: 'Find a game you lost to an attack. Identify the first moment when you could have exchanged an attacking piece or improved your king.',
    homework: 'Play a training game starting from a slightly worse position and try to hold it. Solve ten puzzles in which the goal is to defend or save the game.',
  },
  'Space, Activity & Initiative': {
    overview: 'Some positions are better even though material is equal. This lesson explains why, using three connected ideas: space, activity and initiative. You will learn how to recognise them, how to increase them, and how to stop your opponent from equalising.',
    topics: ['Gaining and using space', 'Measuring piece activity', 'Taking the initiative', 'Restricting the opponent'],
    theory: 'The side with more space has more squares for its pieces and can switch from one wing to the other more easily. For that reason it usually avoids exchanges, while the cramped side welcomes them. The initiative means making threats that the opponent must answer. It is temporary, so it should be converted into something lasting, such as a better structure, material or a weak king. Too much space can also overextend, leaving pawns that are hard to protect.',
    preparation: 'Compare the number of squares controlled by each side in two positions from your games. Decide who has more space and why.',
    homework: 'Analyse a game in which one side slowly squeezed the other. Write down three moves that prevented freeing play. Practise the idea in one long game.',
  },
  'Strong Squares & Outposts': {
    overview: 'A strong square can be worth more than a pawn. In this lesson we learn to find squares that the opponent can no longer defend with pawns and to place our pieces there. We also look from the other side and learn how to avoid creating such squares in our own position.',
    topics: ['Identifying weak squares', 'Knight outposts', 'Creating a strong square', 'Challenging an outpost'],
    theory: 'A square becomes weak when the pawns that could protect it have advanced or been exchanged. An outpost is a square in or near enemy territory, protected by our own pawn, from which a piece cannot be driven by an enemy pawn. Knights benefit most because they need close-range bases. To secure an outpost, we often exchange the piece that could challenge it, such as the bishop that moves on squares of that colour.',
    preparation: 'Look at a position with a fixed pawn chain and mark every square that neither side\'s pawns can control.',
    homework: 'Find three knight outposts in your own games or in model games, and note whether each was used. Play a game with the specific aim of creating one.',
  },
  'Pawn Structure Fundamentals': {
    overview: 'Pawns cannot move backwards, so each pawn move leaves a permanent trace. This lesson teaches the language of pawn structure and the plans that follow from it. By the end, you will be able to look only at the pawns and describe what both sides should be doing.',
    topics: ['Isolated and doubled pawns', 'Backward pawns', 'Passed pawns and majorities', 'Choosing a plan from the structure'],
    theory: 'An isolated pawn has no neighbouring pawns to protect it, and the square in front of it is a natural blockade point, but it often brings open files and active pieces. Doubled pawns may be weak, yet they can open a file or guard key squares. A backward pawn on a half-open file is a common target. A pawn majority can produce a passed pawn, which gains value as pieces are exchanged. Whether a feature is weak depends on whether it can be attacked.',
    preparation: 'Take three finished games and remove all the pieces in your mind. Describe the pawn structure and any weaknesses.',
    homework: 'Draw or set up one example of each pawn type and write a plan for both sides. In your next game, note the first permanent change in the structure.',
  },
  'Bishop Activity': {
    overview: 'The bishop can be the best or the worst piece on the board, and the pawns usually decide which. We explore how to place pawns and bishops in harmony and how to open the position at the right time. You will also learn why owning two bishops is often a real advantage.',
    topics: ['Good and bad bishops', 'Pawn placement by colour', 'The fianchetto', 'The bishop pair'],
    theory: 'A bishop is called bad when its own pawns are fixed on squares of its colour and limit its movement. A bad bishop may still be useful if it stands outside the pawn chain or protects important points. With one bishop, we generally place pawns on the opposite colour. The bishop pair controls both colours and grows stronger as the position opens. A fianchettoed bishop is powerful on a long diagonal, but exchanging it leaves holes around the king.',
    preparation: 'Look at your last three games and decide whether each of your bishops was good or bad at move twenty.',
    homework: 'Study one game won with the bishop pair and list the pawn moves that opened the position. Find a plan to improve a bad bishop in a position chosen by your coach.',
  },
  'Knight Manoeuvring': {
    overview: 'Knights move slowly but reach squares that no other piece can influence in the same way. This lesson teaches you to plan their routes in advance instead of moving them one step at a time. We study closed positions and blockades, where knights often outperform bishops.',
    topics: ['Planning multi-move routes', 'Knights in closed positions', 'Blockading passed pawns', 'Knight against bishop'],
    theory: 'Because a knight changes square colour with every move, some nearby squares take several moves to reach, so good planning starts from the target square and works backwards. Knights are strongest near the centre and weakest on the edge. In closed positions they can jump over pawn chains. A knight in front of a passed pawn is an excellent blockader, because it stops the pawn while still attacking other squares. In open positions with pawns on both wings, the bishop is usually preferred.',
    preparation: 'Practise moving a knight from a1 to h8 in the fewest moves. Then choose three target squares and find the shortest safe route.',
    homework: 'Solve five manoeuvring exercises in which no immediate tactic exists. Analyse one game in which a knight dominated a bishop and explain why.',
  },
  'Major Piece Coordination': {
    overview: 'Rooks and queens need open lines and teamwork. In this lesson we learn how to seize a file, enter the opponent\'s position and combine the heavy pieces against a target. The examples show how small file advantages grow into winning positions.',
    topics: ['Controlling open files', 'Doubling and tripling heavy pieces', 'The seventh rank', 'Targets for major pieces'],
    theory: 'A file is valuable only if there is a useful entry square on it. Doubling rooks helps to win the battle for the file, and a protected square on that file lets us place a piece there and prevent exchanges. A rook on the seventh rank attacks pawns from the side and confines the king, and two rooks there can be decisive. With heavy pieces, king safety stays critical until the very end, so we make sure that our own king is secure before invading.',
    preparation: 'Review the open and half-open files in two of your games. Note which side took control and which rook moved first.',
    homework: 'Set up a position with one open file and play it out from both sides. Solve ten puzzles involving rooks on the seventh rank or batteries on a file.',
  },
}
