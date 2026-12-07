// Branching dialogue trees. A node's text may be a function of the save state; choices may be gated
// with `when` so each NPC reacts to what Ayu has already done. `effect` names a puzzle effect.

const has = (s, id) => s.inv.includes(id);

export const DIALOGUES = {
  sari: {
    start: (s) => (s.flags.metSari ? 'again' : 'intro'),
    nodes: {
      intro: {
        who: 'sari',
        text: 'Ayu! Thank the mountain. Pak Darto went up the hill at dusk for the first red cherries, and the fog swallowed the path behind him.',
        next: 'intro2',
        effect: 'meetSari',
      },
      intro2: {
        who: 'ayu',
        text: 'The Harvest Roast is at dawn. Without his first cherries the village loses its blessing cup.',
        next: 'hub',
      },
      again: {
        who: 'sari',
        text: (s) =>
          s.flags.bridgeFixed
            ? 'You fixed the ravine bridge? Go, nak. The kettle and I will wait.'
            : has(s, 'litLamp')
              ? "That flame! That's Darto's lamp. You've been rummaging in his shed, haven't you?"
              : s.flags.shedOpen
                ? 'You opened his shed. Good. He hid half the village in there, that hoarder.'
                : 'Back already? The fog is not getting any thinner.',
        next: 'hub',
      },
      hub: {
        who: 'sari',
        text: 'What do you need to know?',
        choices: [
          { text: 'Where did Pak Darto go?', next: 'where' },
          { text: 'Why is the fog so thick tonight?', next: 'fog' },
          { text: "I'll find him. Can you lend me anything?", next: 'help', when: (s) => !s.flags.gotMatches },
          { text: 'Pak Darto hid his key where?', next: 'key', when: (s) => s.flags.gotMatches && !s.flags.shedOpen },
          { text: 'Bimo is waiting at the ravine, scared.', next: 'bimo', when: (s) => s.flags.metBimo },
          { text: 'Goodbye for now.', next: null },
        ],
      },
      where: {
        who: 'sari',
        text: 'The old ravine trail. Stubborn man tore the trail map in half arguing with the council. One half is still pinned to my notice board.',
        next: 'hub',
        effect: 'hearAboutMap',
      },
      fog: {
        who: 'sari',
        text: 'Kabut kopi, grandmother called it. It rolls in when the beans ripen, and leaves when someone sounds the hilltop kentongan at first light.',
        next: 'hub',
      },
      help: {
        who: 'sari',
        text: "Take my matches. And listen: Darto keeps his spare shed key buried in a coffee sack. 'Only a roaster would dig there,' he says.",
        next: 'hub',
        effect: 'giveMatches',
      },
      key: {
        who: 'sari',
        text: 'In the coffee sacks, in his yard. Dig past the green beans. You will smell the brass before you see it.',
        next: 'hub',
      },
      bimo: {
        who: 'sari',
        text: 'Bimo! That boy wrapped his goat in my scarf last rainy season. Tell him I am frying banana fritters for brave children.',
        next: 'hub',
        effect: 'promiseFritters',
      },
    },
  },

  bimo: {
    start: (s) => (s.flags.metBimo ? 'again' : 'intro'),
    nodes: {
      intro: {
        who: 'bimo',
        text: "D-don't come closer! Oh... you're not a fog ghost. You're the courier in the yellow coat.",
        next: 'intro2',
        effect: 'meetBimo',
      },
      intro2: {
        who: 'ayu',
        text: 'Bimo? What are you doing out here alone in the dark?',
        next: 'intro3',
      },
      intro3: {
        who: 'bimo',
        text: 'Pak Darto told me to wait with Kambing and sound the kentongan if he was late. But I can not see the bridge, and the fog ate my courage.',
        next: 'hub',
      },
      again: {
        who: 'bimo',
        text: (s) =>
          s.flags.bimoBrave
            ? 'Your light made the fog shy. I am not scared now. Mostly.'
            : s.flags.sariFritters
              ? 'Banana fritters? For brave children? ...I could try being brave.'
              : 'Still foggy. Still scary. Kambing is pretending he is fine.',
        next: 'hub',
      },
      hub: {
        who: 'bimo',
        text: 'What is it?',
        choices: [
          { text: 'Did Pak Darto cross the bridge?', next: 'crossed' },
          { text: "What's that stick in your lap?", next: 'stick' },
          { text: 'Look, Bimo, a light!', next: 'light', when: (s) => has(s, 'litLamp') && !s.flags.fogCleared },
          { text: 'Can I borrow the mallet?', next: 'borrow', when: (s) => !s.flags.gotMallet },
          { text: 'Bu Sari is frying fritters for brave children.', next: 'fritters', when: (s) => s.flags.sariFritters && !s.flags.toldFritters },
          { text: 'Stay here, I will be back.', next: null },
        ],
      },
      crossed: {
        who: 'bimo',
        text: 'He did. Then CRACK, a plank fell into the ravine. He shouted he was fine. Grown-ups always shout that.',
        next: 'hub',
        effect: 'hearAboutPlank',
      },
      stick: {
        who: 'bimo',
        text: 'The kentongan mallet. The bamboo drum hangs at the hilltop watch post. The right rhythm calls the whole village.',
        next: 'hub',
      },
      light: {
        who: 'bimo',
        text: 'Ohh... the fog backs away from it like Kambing from a bath. I can see the bridge! There is a gap in the middle.',
        next: 'hub',
        effect: 'clearFog',
      },
      borrow: {
        who: 'bimo',
        text: (s) =>
          s.flags.bimoBrave
            ? 'With your lamp I am brave enough to let go. Take it. Sound it loud for Pak Darto.'
            : 'No! It is the only brave thing I have. If I could see some light, maybe I could let go of it.',
        next: 'hub',
        effect: 'askForMallet',
      },
      fritters: {
        who: 'bimo',
        text: 'For brave children? Then I will be the bravest. Kambing too. Kambing loves fritters.',
        next: 'hub',
        effect: 'tellFritters',
      },
    },
  },

  darto: {
    start: (s) => (s.flags.metDarto ? 'again' : 'intro'),
    nodes: {
      intro: {
        who: 'darto',
        text: 'Ayu?! Through the fog and over my rotten bridge? Hah! You have roaster blood after all.',
        next: 'intro2',
        effect: 'meetDarto',
      },
      intro2: { who: 'ayu', text: 'Your ankle, Pak. Can you walk?', next: 'intro3' },
      intro3: {
        who: 'darto',
        text: "Twisted it on the last step. But look: the first cherries, red as Bu Sari's headscarf. The roast can still happen.",
        next: 'hub',
      },
      again: {
        who: 'darto',
        text: (s) => (s.flags.knowsRhythm ? 'Three long, two short. Go on, wake the valley.' : 'Still here. My ankle and I are not going anywhere.'),
        next: 'hub',
      },
      hub: {
        who: 'darto',
        text: 'Ask, child. My ankle has time.',
        choices: [
          { text: 'How do we tell the village?', next: 'rhythm' },
          { text: 'I opened your shed with the sack key.', next: 'shed', when: (s) => s.flags.shedOpen },
          { text: 'Why did you tear the trail map?', next: 'map', when: (s) => has(s, 'trailMap') },
          { text: 'Bimo lent me his mallet.', next: 'mallet', when: (s) => s.flags.gotMallet },
          { text: 'Rest. I will handle this.', next: null },
        ],
      },
      rhythm: {
        who: 'darto',
        text: "Beat the kentongan: three long, two short. It means 'all is well, light the roaster'. The fog listens to that rhythm.",
        next: 'hub',
        effect: 'learnRhythm',
      },
      shed: {
        who: 'darto',
        text: 'Only a roaster would dig there! Bu Sari told you, didn\'t she? That woman keeps every secret but mine.',
        next: 'hub',
      },
      map: {
        who: 'darto',
        text: 'The council wanted to pave my trail. I tore their map to make a point. Turns out the point was: keep both halves.',
        next: 'hub',
      },
      mallet: {
        who: 'darto',
        text: 'Brave boy. Tell him his goat may sit in the front row of the festival.',
        next: 'hub',
      },
    },
  },
};
