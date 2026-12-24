// Full lesson descriptions, keyed by the lesson titles in src/data/curriculum.ts.
// Course "advanced-strategy", lessons 13 to 23.
import type { LessonDetails } from '../../../src/data/portal'

export const advancedDetails2: Record<string, LessonDetails> = {
  'Strategic Imbalances': {
    overview: 'Most advanced positions are not simply better or worse; they are different. This lesson teaches you to define those differences and use them as the basis for a plan. We study how strong players increase the importance of their own advantages.',
    topics: ['Minor-piece and material imbalances', 'Space against structure', 'Initiative against material', 'Planning from differences'],
    theory: 'An imbalance is any lasting or temporary difference between the two sides, including pawn structure, space, minor pieces, material, open files, development and king safety. The method, popularised by Jeremy Silman, is to list them and then create conditions in which ours matter most. A player with bishops may open the game, while the player with knights seeks fixed squares. Dynamic advantages call for speed, and structural ones allow patience.',
    preparation: 'List the imbalances in two of your recent middlegames and decide which was most important.',
    homework: 'Analyse four positions with at least three imbalances each and write a plan for both sides. Play a training game from one of them and test your plan.',
  },
  'Minor Piece Strategy': {
    overview: 'The value of a minor piece changes with the pawns, the open lines and the remaining material. In this lesson we go beyond simple rules and learn how to influence that value. The examples include both middlegames and endings.',
    topics: ['Using the bishop pair', 'Opposite-coloured bishops in attack', 'Dominant knights', 'Changing the structure to suit a piece'],
    theory: 'The bishop pair gains strength when lines open and there are targets on both wings, but it may need time and patience. With opposite-coloured bishops, the attacker often has an extra piece in effect, since the defender\'s bishop cannot protect the same squares. A knight dominates when it has a secure post and the enemy bishop is blocked. Pawn moves should be chosen with the remaining minor pieces in mind, because each one opens or closes possibilities.',
    preparation: 'Review outposts and good bishops. Find one game in which opposite-coloured bishops remained with queens or rooks on the board.',
    homework: 'Study three model games, one for each theme: bishop pair, dominant knight and attack with opposite-coloured bishops. Summarise the key pawn decision in each.',
  },
  'Pawn Structures I': {
    overview: 'Pawn structures are a shortcut to understanding many openings at once. This lesson examines three structures that arise repeatedly in queen\'s pawn and related openings. We learn the plans for both sides, so that you can play with or against each one.',
    topics: ['The isolated queen\'s pawn', 'Hanging pawns', 'The Carlsbad structure', 'Favourable exchanges in each structure'],
    theory: 'The isolated queen\'s pawn gives space, open lines and attacking chances, while the opponent aims to exchange minor pieces and blockade the square in front of it. Hanging pawns control central squares and can advance dynamically, but they need piece support. In the Carlsbad structure, White often chooses between the minority attack with b4 and b5, central expansion with e4, and kingside play, while Black looks for activity on the kingside and a strong post on e4.',
    preparation: 'Check which of your openings can lead to these structures. Bring one example for discussion.',
    homework: 'Create a one-page guide to each structure with plans, ideal squares and useful exchanges. Play two training games in one structure, changing sides.',
  },
  'Pawn Structures II': {
    overview: 'We continue with structures that demand longer plans and careful timing. These positions may appear slow, yet a well-chosen break can change everything. You will compare chains, clamps and flexible set-ups, and learn how one structure turns into another.',
    topics: ['French and King\'s Indian chains', 'The Maroczy Bind', 'The Hedgehog', 'Sicilian structures and transitions'],
    theory: 'In a pawn chain, play is often directed at the base, or at the head when the base is out of reach. In the French, Black commonly challenges with c5 and f6; in the King\'s Indian, both sides often attack on opposite wings. The Maroczy Bind, with pawns on c4 and e4, restricts the d5 break. The Hedgehog accepts less space but waits for b5 or d5. Sicilian structures often feature a half-open c-file and, in some lines, a debated weakness on d5.',
    preparation: 'Review the structures from lesson 15. Identify the main pawn breaks in two positions from your own repertoire.',
    homework: 'Select two structures from the lesson and collect one instructive win for each side. Note the moment of the decisive break and how it was prepared.',
  },
  'Closed Positions': {
    overview: 'Locked positions test patience and planning. Without open lines, small manoeuvres and correct preparation become decisive. This lesson shows how to choose a wing, organise the pieces and decide when the time for action has arrived.',
    topics: ['Choosing the correct wing', 'Rerouting pieces behind the lines', 'Preparing pawn breaks', 'Sacrifices that open the position'],
    theory: 'A useful guide is to play on the side where our pawn chain points and where we have more space. In closed positions, time matters less than piece placement, so longer regroupings can be justified. Knights often gain value, but a bishop outside the chain may also be excellent. The player who controls the main break usually controls the game. When no normal break exists, a piece or exchange sacrifice may be the only way to make progress.',
    preparation: 'Set up two locked positions and identify every possible pawn break for both sides.',
    homework: 'Play a training game from a closed position with a long time control. Afterwards, write down each regrouping plan and whether the break was played too early, too late or on time.',
  },
  'Prophylaxis & Defence': {
    overview: 'Prevention can be stronger than attack. In this lesson we study prophylactic thinking and the art of solid defence. You will learn to recognise the opponent\'s plan early and to make moves that improve your position while limiting theirs.',
    topics: ['Asking what the opponent wants to do next', 'Preventive moves', 'Restricting counterplay', 'Organising a resilient defence'],
    theory: 'Prophylaxis, a concept closely associated with Nimzowitsch and later with Karpov and Dvoretsky, means identifying and reducing the opponent\'s useful possibilities. A good preventive move also serves our own plan. In difficult positions, we look for a stable structure, defend economically and avoid creating new weaknesses. Making the opponent solve one more problem at every move can turn a worse position into a practical fight.',
    preparation: 'In two quiet positions, write down the move the opponent would like to play if it were their turn.',
    homework: 'Analyse one game by Karpov or Petrosian and mark five moves that prevented an idea. Play a long game and record the opponent\'s plan every eight moves.',
  },
  'Positional Sacrifices': {
    overview: 'A sacrifice does not have to lead to mate or an immediate return of material. This lesson examines sacrifices that bring lasting positional benefits. We learn how to judge them calmly and how to continue when no quick win exists.',
    topics: ['The exchange sacrifice', 'Pawn sacrifices for activity', 'Control of key squares', 'Evaluating long-term compensation'],
    theory: 'Compensation may include a dominant knight, a damaged enemy structure, control of one colour, a strong passed pawn or a lasting initiative. The exchange sacrifice on c3 in the Sicilian and Petrosian\'s sacrifices to establish a blockade are classic models. A rook needs open lines, so giving up the exchange is more attractive when the enemy rooks have none. After the sacrifice, we improve steadily and avoid rushing to recover material.',
    preparation: 'Revise outposts and colour complexes. Find one position in which a rook is less active than an enemy minor piece.',
    homework: 'Study four exchange sacrifices and list the exact compensation in each. Play a training game from one of them with the side that has given up material.',
  },
  'Converting Advantages': {
    overview: 'Many winning positions are spoiled because the player relaxes or hurries. This lesson develops a method for turning an advantage into a full point. We discuss material, positional and initiative-based advantages and the technique suited to each.',
    topics: ['Limiting counterplay', 'Choosing the right simplifications', 'The principle of two weaknesses', 'Maintaining concentration'],
    theory: 'With a material advantage, exchanging pieces usually helps, provided that the resulting ending is winning. The principle of two weaknesses explains why one target may be defended, while two distant targets stretch the defence beyond its limit. Before playing actively, we remove the opponent\'s last chances. Technique also includes patience: improving the king, fixing weaknesses and repeating a position once to gain time or information when it is safe.',
    preparation: 'Bring one game in which you failed to win a clearly better position. Mark the first move that allowed counterplay.',
    homework: 'Play three winning positions against a strong opponent or engine. Record the conversion plan, the counterplay you prevented and any moment when the advantage decreased.',
  },
  'Competitive Opening Repertoire': {
    overview: 'A tournament repertoire must be sound, suited to your style and possible to maintain. In this lesson we organise your openings into a coherent system. We decide what to learn deeply, what to know in outline and how to keep your files useful.',
    topics: ['Selecting main systems', 'Practical alternatives', 'Organising opening files', 'Learning ideas behind variations'],
    theory: 'A competitive repertoire normally includes a principal choice and a secondary option for important situations. We look for openings with related structures, check critical lines carefully and record the reason for each important move. Engine evaluations are helpful, but a line that is easy to understand and play may be more valuable than a slightly better one that is difficult to remember. Regular review and practical testing keep the repertoire alive.',
    preparation: 'Prepare a list of your current openings, recent results and the lines that cause difficulty.',
    homework: 'Build a file for one opening containing the main line, two alternatives, a typical plan and two model games. Test it in at least four games and correct the gaps.',
  },
  'Opening-to-Middlegame Transition': {
    overview: 'The moment preparation ends is one of the most important in the game. This lesson connects your openings with the middlegames and endings they produce. You will learn to continue with a plan instead of searching for the next memorised move.',
    topics: ['Typical plans after the opening', 'Ideal piece placement', 'Common transformations', 'Endings linked to openings'],
    theory: 'Each opening leaves a characteristic structure, and with it come standard manoeuvres, breaks and favourable exchanges. At the end of preparation we pause, assess what has changed and identify the first middlegame decision. Knowing typical endings also influences the choice of exchanges; for example, some opening advantages remain valuable even without queens. Model games are the best way to absorb these connections.',
    preparation: 'Choose one line from your repertoire and note the position in which your knowledge normally ends.',
    homework: 'Study three complete model games from that line and summarise their middlegame plans. Play a training game from the final preparation position with each colour.',
  },
  'Opponent Analysis & Preparation': {
    overview: 'Preparing for a particular opponent can give you a clearer start and more confidence. This lesson shows how to gather useful information without becoming overwhelmed. We create a concise plan that remains valid even when the opponent surprises us.',
    topics: ['Studying an opponent\'s games', 'Identifying preferences and weaknesses', 'Choosing a suitable opening', 'Preparing a flexible plan'],
    theory: 'We look for patterns: preferred openings, reactions to pressure, handling of time, comfort in endings and performance in open or closed positions. A small sample can mislead, so conclusions should be modest. The best opening choice combines the opponent\'s likely discomfort with our own understanding. Good preparation also includes a reply to a surprise and a realistic assessment of our strengths. Sleep and energy matter more than one additional variation late at night.',
    preparation: 'Collect five public games by a likely opponent, or ask your coach to provide a practice profile.',
    homework: 'Write a one-page preparation sheet with opening choices, strengths, weaknesses and two likely scenarios. After the game, note which assumptions were correct.',
  },
}
