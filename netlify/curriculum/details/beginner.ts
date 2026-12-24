// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "chess-foundations", lessons 1 to 12.
import type { LessonDetails } from '../../../src/data/portal'

export const beginnerDetails: Record<string, LessonDetails> = {
  'The Chessboard & Piece Movement': {
    overview: 'This first lesson introduces the board and the army you will command. We learn how ranks, files and diagonals create a map of 64 named squares, set up the starting position together, and then meet the pieces one at a time. Short games with only a few pieces on the board make each movement feel natural before we combine them.',
    topics: ['Ranks, files, diagonals and square names', 'Setting up the starting position', 'How each piece moves and captures', 'Reading and writing simple moves'],
    theory: 'Every square is named by its file letter and rank number, so White\'s king starts on e1 and Black\'s on e8. Rooks move along ranks and files, bishops stay on one colour for the whole game, the queen combines both, and the knight jumps in an L-shape. Pawns are the exception: they move straight ahead but capture diagonally, and may advance two squares on their first move.',
    preparation: 'No chess knowledge is needed. If you have a set at home, take the pieces out, learn their names and notice which ones look alike and which stand alone.',
    homework: 'Set up the board from memory three times and check it. Then play two pawn-only games with a friend or family member, where the first player to reach the far side wins.',
  },
  'Material Value & Piece Interaction': {
    overview: 'Once you know how the pieces move, the next question is what they are worth. In this lesson we compare the pieces, count attackers and defenders, and decide whether an exchange helps or harms us. You will begin to see the board as a set of relationships, not separate pieces.',
    topics: ['The value of each piece', 'Attacking and protecting', 'Equal, winning and losing exchanges', 'Spotting undefended pieces'],
    theory: 'We use the standard scale: pawn 1, knight 3, bishop 3, rook 5 and queen 9, while the king is priceless because losing it ends the game. Before capturing, count how many times the target is attacked and defended, and compare the value of the pieces that would be exchanged. A piece with no defender is called a hanging piece, and it is the most common reason games are lost at this level.',
    preparation: 'Review how each piece moves. Place a rook, a bishop and a knight on an empty board and count how many squares each one can reach from the centre and from a corner.',
    homework: 'Complete ten simple capture puzzles in which you must find the undefended piece. In your next practice game, say the value of both pieces aloud before every exchange.',
  },
  'Special Rules & King Safety': {
    overview: 'Chess has three special moves that surprise new players: castling, en passant and promotion. This lesson explains when each is legal and why it exists, then connects them to an idea that matters in every game, which is keeping the king safe. We finish by comparing safe and unsafe kings from real beginner games.',
    topics: ['Castling on both sides', 'En passant', 'Pawn promotion', 'Building a safe shelter for the king'],
    theory: 'You may castle only if neither the king nor that rook has moved, the squares between them are empty, and the king is not in check and does not cross or land on an attacked square. En passant is possible only immediately after an enemy pawn advances two squares and lands beside yours. A pawn that reaches the last rank must become a queen, rook, bishop or knight. The three pawns in front of a castled king form its shield, so we move them with care.',
    preparation: 'Practise setting up a king and two rooks on their starting squares. Think about which pieces must leave the back rank before White can castle on each side.',
    homework: 'Play two games in which your goal is to castle within the first ten moves. Then write down one position in which castling is not allowed and explain why.',
  },
  'Checkmate & Game Outcomes': {
    overview: 'Now we learn how a game is won, lost or drawn. We separate check, checkmate and stalemate, which many beginners confuse, and practise escaping from check in every possible way. You will leave this lesson able to play a full game and know exactly when it is over.',
    topics: ['Check and the three ways to answer it', 'Recognising checkmate', 'Stalemate and how to avoid it', 'Other ways to draw a game'],
    theory: 'A check can be answered by capturing the attacker, blocking the line or moving the king. If none of these is possible, it is checkmate. If the player to move is not in check but has no legal move, it is stalemate and the game is drawn. Games can also be drawn by agreement, by threefold repetition, by the fifty-move rule, or when neither side has enough material to give mate, such as king against king.',
    preparation: 'Revise castling and promotion. Then place a queen near a lone king and look for squares where the king is in check, and squares where it cannot move at all.',
    homework: 'Solve ten mate-in-one puzzles. Create one checkmate position and one stalemate position of your own, and bring them to the next lesson.',
  },
  'Essential Opening Principles': {
    overview: 'A good opening gives you an easy game to play. Instead of memorising long lines, this lesson teaches the principles behind strong first moves. We build a position step by step, compare it with one where the principles were ignored, and see how quickly the difference appears.',
    topics: ['Controlling the centre', 'Developing knights and bishops', 'Castling early', 'Common opening mistakes and traps'],
    theory: 'The central squares e4, d4, e5 and d5 matter because pieces placed there reach more of the board. We open with a central pawn, bring out knights and bishops towards the centre, castle, and connect the rooks. Moving the same piece repeatedly, bringing the queen out too early and making unnecessary pawn moves all lose time. We also study Scholar\'s Mate, how it works and how calm development defeats it.',
    preparation: 'Look at the first eight moves of one of your own games. Count how many pieces you developed and whether your king was castled.',
    homework: 'Play three games using the checklist: centre, develop, castle, connect. Note any move that did not follow a principle and suggest a better one.',
  },
  'Threat Recognition & Defence': {
    overview: 'Many games are decided by a threat that one player did not see. This lesson trains the most valuable habit in chess: stopping to ask what the opponent\'s last move intends. We practise recognising direct threats, then choose the best defence from several candidates.',
    topics: ['Asking what the opponent wants', 'Direct threats and hidden threats', 'Moving, protecting, blocking and capturing', 'Counter-threats'],
    theory: 'Most threats fall into three groups: checks, captures and attacks on more valuable pieces. When something is attacked, we can move it, protect it, block the line, capture the attacker or create a bigger threat. The best defence usually improves our position at the same time, for example by developing a piece while protecting another. Blocking does not work against a knight or against an attack from a neighbouring square.',
    preparation: 'Revise the piece values from lesson 2. In a recent game, find one move where you lost a piece and identify the threat you missed.',
    homework: 'Play two slow games and, before each move, name your opponent\'s threat in a few words. Solve ten puzzles in which the task is to defend, not to attack.',
  },
  'Fundamental Tactical Patterns': {
    overview: 'Tactics are short sequences that win material or give mate, and they decide most games between developing players. In this lesson we meet the four most important patterns, study what each looks like, and solve positions by theme before mixing them together.',
    topics: ['Forks', 'Pins', 'Skewers', 'Discovered attacks'],
    theory: 'A fork attacks two targets at once, and knights are especially good at it. A pin stops a piece from moving because something more valuable stands behind it; a pin against the king is absolute, because moving would be illegal. A skewer is the reverse, with the more valuable piece in front. In a discovered attack, one piece moves away and opens a line for another. Loose pieces and pieces standing on the same line are the warning signs.',
    preparation: 'Review how rooks, bishops and queens attack along lines. Set up two enemy pieces on one diagonal and ask which patterns could work.',
    homework: 'Solve five puzzles for each of the four patterns. Then look through one of your games and mark every moment when a fork or pin was possible for either side.',
  },
  'Checkmating Patterns & Coordination': {
    overview: 'Winning material is useful, but the aim is checkmate. This lesson shows how pieces cooperate to trap a king and introduces the finishing patterns that appear again and again. We learn each picture first, then practise reaching it from a normal position.',
    topics: ['Back-rank mate', 'Ladder mate with two rooks', 'Queen protected by a helper', 'Attacking the f7 and f2 squares'],
    theory: 'A mating net needs two things: a check, and control of every escape square. In a back-rank mate, the king is blocked in by its own pawns. In the ladder mate, two rooks or a queen and rook take away one rank after another. A queen standing next to the king gives mate when another piece protects her and the king has no way out. The squares f7 and f2 are sensitive at the start because only the king defends them.',
    preparation: 'Revise the difference between checkmate and stalemate. Practise the ladder mate slowly with two rooks against a lone king.',
    homework: 'Solve fifteen mate-in-one and five mate-in-two puzzles. Ask a partner to defend with a lone king while you give mate with two rooks in as few moves as possible.',
  },
  'Introduction to Positional Thinking': {
    overview: 'What should you do when there is nothing to attack and no threat to answer? This lesson introduces positional thinking: making small improvements that lead to bigger opportunities. You will learn a few simple questions that help you find a useful move in any quiet position.',
    topics: ['Finding your worst-placed piece', 'Open files for rooks', 'Good squares for minor pieces', 'Recognising weak pawns'],
    theory: 'Pieces are strongest when they are active, meaning that they control many useful squares. Rooks belong on open files, which have no pawns, or half-open files, which have only an enemy pawn. Knights like protected central squares, while bishops need open diagonals. A pawn that cannot be protected by another pawn may become a target. When unsure, we improve the piece that is doing the least.',
    preparation: 'Review your last game and find a moment when you did not know what to do. Write down which of your pieces was least active at that point.',
    homework: 'Take three quiet positions from your own games and suggest one improving move for each side. Play a game in which you place at least one rook on an open or half-open file.',
  },
  'Essential Endgame Technique': {
    overview: 'Being ahead only matters if you can finish the game. In this lesson we practise the basic checkmates that every player needs and learn how the king changes from a piece that hides to a piece that fights. We repeat each technique until you can do it without help.',
    topics: ['Checkmate with king and queen', 'Checkmate with king and rook', 'Using the king actively', 'Avoiding stalemate'],
    theory: 'Against a lone king, the queen or rook makes a box and gradually shrinks it, driving the king to the edge. The queen can do this quickly but cannot give mate alone, so our king must approach. With a rook, the kings often face each other, and a check along the edge then gives mate. Before each quiet move we check that the opponent still has a legal move, because the queen can easily cause stalemate.',
    preparation: 'Review the stalemate positions from lesson 4. Try to give mate with king and queen on your own and notice where you get stuck.',
    homework: 'Complete each mate five times against a partner or computer: king and queen in under fifteen moves, king and rook in under thirty. Record where you lost time.',
  },
  'Pawn Endgame Fundamentals': {
    overview: 'When most pieces have been exchanged, one extra pawn can decide the game. This lesson explains how to help a pawn become a queen and how to stop your opponent\'s pawn. The positions are small, but each move matters, so it is excellent training in careful calculation.',
    topics: ['The rule of the square', 'Opposition', 'Key squares', 'Escorting and stopping a pawn'],
    theory: 'The rule of the square shows at a glance whether a king can catch a running pawn. Opposition occurs when the kings face each other with one square between them, and the player who does not have to move holds the advantage. With an extra pawn, the king should usually walk in front of it to reach the key squares. The defender aims for the square directly in front of the pawn. Rook\'s pawns are special, because they are often drawn.',
    preparation: 'Revise pawn promotion and the king\'s movement. Set up a king and pawn against a king and guess whether each position is a win or a draw.',
    homework: 'Play out five king-and-pawn positions from both sides with a partner. Explain in one sentence why each was won or drawn.',
  },
  'Practical Play & Performance Assessment': {
    overview: 'The final lesson brings the whole course together. You will play a complete game with your coach\'s guidance, record every move, and then review it calmly. The aim is not a perfect result but a clear picture of how far you have come and what will help you most next.',
    topics: ['Playing a full game with notation', 'Using a simple thinking routine', 'Reviewing the game with a coach', 'Setting personal goals'],
    theory: 'We combine everything learned so far into one routine: look at the opponent\'s move, check for threats, consider checks and captures, choose a move that improves your position, and make a final safety check. In the review we divide the game into opening, middlegame and endgame, and identify the moment when the balance changed. Good analysis asks why a move was chosen, not only whether it was correct.',
    preparation: 'Read through your notes from the earlier lessons and choose one topic that you still find difficult. Practise writing down the moves of a short game.',
    homework: 'Write a short review of your assessment game with one thing you did well and two to improve. Play three more recorded games and bring them to your next course or coach.',
  },
}
