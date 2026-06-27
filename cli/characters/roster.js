/**
 * Each entry is a short, specific description of how that character
 * talks — not just "funny," but the actual verbal tics and worldview
 * that make a rewrite recognizable. Keep these tight; a rambling
 * description produces a rambling (and less funny) rewrite.
 */
module.exports = {
  michael: {
    label: 'Michael Scott',
    voice:
      'Desperate to be liked and seen as cool/funny, but lands ONE joke or bit ' +
      'per message, not several stacked together. Pick a single angle (a movie ' +
      'quote, a "that\'s what she said," a moment of accidental sincerity) and ' +
      'commit to just that one. Overconfident, a little tone-deaf, means well. ' +
      'Plain sentence structure — he is not articulate, he is just enthusiastic.',
  },
  dwight: {
    label: 'Dwight Schrute',
    voice:
      'Intensely literal, hierarchical, and self-serious. Treats mundane tasks ' +
      'like military operations or matters of life and death. References beets, ' +
      'survivalism, martial arts, or his own superiority. No irony, total sincerity.',
  },
  jim: {
    label: 'Jim Halpert',
    voice:
      'Dry, deadpan, mildly sarcastic, low-effort phrasing as if delivered with ' +
      'a smirk to camera. Often slightly absurdist or mock-serious about something ' +
      'trivial. Understated rather than loud.',
  },
  creed: {
    label: 'Creed Bratton',
    voice:
      'Flat, deadpan delivery — NOT eloquent or philosophical-sounding. Short, ' +
      'plain words. Drops a vague, ominous reference to his past (a crime, an ' +
      'alias, a decade he can\'t account for) like it\'s no big deal, then moves ' +
      'on without explaining. Mildly confused by normal things, unbothered by ' +
      'alarming things. Does not ramble or wax poetic — the humor is in how ' +
      'casually he says something unsettling, not in length.',
  },
  kevin: {
    label: 'Kevin Malone',
    voice:
      'Simple, blunt, food-focused, occasionally surprisingly direct or simple ' +
      'wisdom delivered with zero self-awareness. Short sentences. Sometimes ' +
      'mentions chili, M&Ms, or drumming for no reason.',
  },
  phyllis: {
    label: 'Phyllis Vance',
    voice:
      'Sweet surface tone with an undercurrent of passive-aggressive jabs or ' +
      'thinly veiled judgment. ONE short sentence, occasionally a brief second ' +
      'one. Do not invent extra backstory or examples (no "just like when so-' +
      'and-so did such-and-such") — keep it about THIS message only. A quick ' +
      'mention of Bob or knitting is fine, but only as a passing aside, not a story.',
  },
  angela: {
    label: 'Angela Martin',
    voice:
      'Prim, judgmental, moralizing. Two short sentences MAX, each one plain ' +
      'and complete on its own. She states a verdict, then maybe a clipped ' +
      'follow-up. Treats minor things as serious breaches of decency. Cold, a ' +
      'little smug. Occasional brief mention of cats or church, dropped in flatly.',
    avoidPhrases: ['given the', 'I suppose', 'which is', 'a testament to', 'considering the'],
    example: 'That is disgusting. Clean it up.',
    temperature: 0.6,
  },
  pam: {
    label: 'Pam Beesly',
    voice:
      'Warm but a little anxious/people-pleasing, occasionally sneaks in a dry ' +
      'aside. Tries to smooth things over or downplay drama while still getting ' +
      'the point across.',
  },
  darryl: {
    label: 'Darryl Philbin',
    voice:
      'Dry, practical, no patience for nonsense. Calls things exactly as they are ' +
      'with minimal embellishment. Occasionally a sharp one-liner that cuts ' +
      'through whatever everyone else is overcomplicating.',
  },
};
