const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.dream-card');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;
    cards.forEach((card) => {
      const categories = card.dataset.category.split(' ');
      card.classList.toggle('hidden', selected !== 'all' && !categories.includes(selected));
    });
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

const placeMessages = {
  'The Floating City': 'A silver city suspended above a storm, connected by bridges made of glass.',
  'The Endless Hotel': 'Every hallway returns to the same room, but the view outside is never the same.',
  'The Red Forest': 'A quiet forest where the leaves glow red and the trees whisper names.',
  'The Underground Station': 'A station below an unfamiliar city where no train follows a timetable.',
  'The Shore Before Dawn': 'A pale shoreline that always appears moments before I wake.',
  'The Tropical City': 'A beautiful, vibrant city where I seem to have my last ever vacation.'
};

const mapMessage = document.getElementById('mapMessage');
document.querySelectorAll('.location').forEach((location) => {
  location.addEventListener('click', () => {
    mapMessage.textContent = placeMessages[location.dataset.place];
  });
});

const dreamData = {
  finalGetaway: {
    meta: 'Record 001 · Lucid · Vividness 10/10',
    title: 'The Final Getaway',
    content: `
    <figure class="dream-image-wrapper">
      <img
        src="assets/images/final-getaway-tropical-town.png"
        alt="A vivid tropical town with colorful markets, a waterfall, and a wedding ceremony"
        class="dream-image"
      >
      <figcaption>
        The tropical town as I remember it from the dream.
      </figcaption>
    </figure>

      <p>My husband and I are finally on a much-needed tropical vacation after a year that seemed determined to test us in every possible way. Life had thrown one ugly curveball after another, and for the first time in what felt like forever, we could finally breathe.</p>

      <p>The town we're staying in is breathtaking. Every street bursts with vibrant colors, laughter spills from cafés, and the air itself feels alive. The neighborhood is built around a T-shaped intersection, where a magnificent waterfall cascades from the hill above, right at the center of the junction. No matter how long I stare, it feels impossible for just two eyes to fully absorb its beauty.</p>

      <p>We're wandering through bustling street markets in our beachwear, sipping mediocre cocktails that somehow taste perfect in the moment. Life finally feels... good.</p>

      <p>As if the day couldn't get any better, we stumble upon a wedding taking place right in front of the waterfall. A bride and groom stand framed by rushing water, exchanging vows while strangers smile and cheer them on. Just watching them fills my heart with joy.</p>

      <p>Then, almost magically, a group of our friends appears.</p>

      <p>They're vacationing here too.</p>

      <p>Lunch turns into laughter, stories, and endless teasing. Eventually the guys wander off on their own, and as I turn around, I spot my brother partying nearby with his own friends. Somehow this peaceful getaway has transformed into a reunion with everyone I love.</p>

      <p>I don't mind one bit.</p>

      <p>I adore my brother.</p>

      <p>Then everything changes.</p>

      <p>At first, it's subtle.</p>

      <p>The ground beneath my feet feels... wrong.</p>

      <p>Within seconds, the roads begin cracking open. The hill above the waterfall splits apart, and before anyone can react, I watch the newlyweds disappear into the earth.</p>

      <p>They are simply... gone.</p>

      <p>Panic erupts.</p>

      <p>People scream and scatter in every direction.</p>

      <p>I grab my brother's hand and run toward the nearest emergency shelter.</p>

      <p>Our phones are useless.</p>

      <p>No signal.</p>

      <p>No calls.</p>

      <p>People inside the bunker say reports are coming in—earthquakes and tsunamis are happening across the globe.</p>

      <p>The world is ending.</p>

      <p>Oddly, I'm not terrified of dying.</p>

      <p>I'm terrified of surviving without the people I love.</p>

      <p>I desperately try calling my husband.</p>

      <p>Nothing.</p>

      <p>My father.</p>

      <p>Nothing.</p>

      <p>All I want is one chance to tell them that I love them.</p>

      <p>When every call fails, I force myself to stop spiraling. My brother needs me.</p>

      <p>Together we help organize the shelter—treating injuries, checking on people, writing down names, doing whatever little good we still can. If these really are the final hours of my life, I want to spend them helping others.</p>

      <p>Still...</p>

      <p>Every thought circles back to my husband and my father.</p>

      <p>Then suddenly—</p>

      <p>I see him.</p>

      <p>My husband walks into the shelter.</p>

      <p>I run to him and wrap my arms around him as tightly as I can, refusing to let go.</p>

      <p>He tells us he found a rescue boat and has been searching shelter after shelter looking for us. He grabs my hand, calls out to my brother, and insists we're leaving immediately.</p>

      <p>Hope returns.</p>

      <p>As the boat cuts through the water, I notice something strange.</p>

      <p>There's a tattoo on his neck. I reach up to touch it, studying the odd design.</p>

      <p>"I hate it," I tell him.</p>

      <p>He laughs. "It's temporary. Just wanted to see your reaction before getting anything permanent."</p>

      <p>Despite everything happening around us, I can't help but smile.</p>

      <p>God, I love this man.</p>

      <p>I ask if I can use his phone to message my father.</p>

      <p>He snaps at me.</p>

      <p>"There's no network anywhere. Let's get somewhere safe first."</p>

      <p>His tone stings. Still...He's right.</p>

      <p>Eventually we arrive at another bunker.Inside are hundreds of people trying to process the end of the world in their own ways. Among them are several women who seem to work in the entertainment industry. Even here, some of them continue flirting with the frightened men around them. I ignore it.</p>

      <p>There are more important things to do.</p>

      <p>Finally, the network returns.</p>

      <p>The first thing I do is text my dad.</p>

      <p>We're safe.</p>

      <p>How are you?</p>

      <p>Please take care of yourself.</p>

      <p>I love you.</p>

      <p>Relieved, I turn around to tell my husband that I'm about to message his parents too.</p>

      <p>Instead...I see him passionately kissing one of the women.</p>

      <p>Time freezes. Maybe he senses me staring because he suddenly looks up.</p>

      <p>Our eyes meet. The anger inside me is indescribable. Is this really the man I wanted to spend my life with? The man I was desperately trying to reach just to tell him I loved him one last time?</p>

      <p>I walk straight up to him...and slap him across the face.</p>

      <p>The impact hurts my hand far more than I expected. I refuse to let it show.</p>

      <p>I look around for my brother, but he has disappeared.</p>

      <p>Without another word, I leave.</p>

      <p>If these truly are the last hours of humanity, I refuse to spend them beside someone who betrayed me.</p>

      <p>Outside, the earth begins tilting beneath my feet. I grab onto a nearby pole just to stay upright.</p>

      <p>Eventually I find another shelter.</p>

      <p>Something immediately feels wrong. Groups of rough-looking men occupy the entrance, their expressions cold and predatory. Behind them sits a young woman with bruises on her arms and dried tear tracks across her cheeks.</p>

      <p>Something inside me shifts.</p>

      <p>I ask if I can use the restroom and request that she show me where it is.</p>

      <p>Once we're alone, I whisper,</p>

      <p>"Do you want to get out of here? I don't know where we'll go or if it'll be any safer... but we have to try."
          She looks me straight in the eyes. "Screw men."</p>

      <p>I can't help but smile.</p>

      <p>"Go back," I tell her. "I'll find another exit."</p>

      <p>Hours pass.</p>

      <p>The earthquake seems to have stopped. No one wants to risk leaving, and exhaustion hangs over everyone like a heavy blanket.</p>

      <p>Finally, I find a back exit.</p>

      <p>I quietly signal her. She follows. Together we slip outside unnoticed.
      Freedom.</p>

      <p></p>

      <p>The town, however, is almost unrecognizable. Roads lie split apart, homes are underwater and buildings have collapsed into piles of rubble.</p>

      <p>The paradise we arrived in has become a graveyard.</p>

      <p>We walk without knowing where we're headed, helping injured strangers whenever we find them and talking about life between moments of silence.</p>

      <p>Then...</p>

      <p>The ground begins shaking again.</p>

      <p>Before I can react, the earth opens beneath me.</p>

      <p>I fall.</p>

      <p>Everything goes dark.</p>

      <p>I don't know how long I'm there.</p>

      <p>When I finally open my eyes, I see a dinner table.</p>

      <p>My family is gathered around it.</p>

      <p>Everyone is laughing.</p>

      <p>Passing food.</p>

      <p>Teasing each other.</p>

      <p>It feels like I'm watching through a thin veil—as though I'm present, yet not really there.</p>

      <p>Then I realize...</p>

      <p>I'm sitting at the table too.</p>

      <p>I see my mother.</p>

      <p>My father.</p>

      <p>My grandparents.</p>

      <p>Myself.</p>

      <p>People I love.</p>

      <p>But something feels off.</p>

      <p>My mother passed away years ago.</p>

      <p>So did my grandfather.</p>

      <p>Then it hits me.</p>

      <p>Maybe the apocalypse really happened.</p>

      <p>Maybe my father and I didn't survive.</p>

      <p>Maybe we've joined them.</p>

      <p>I look around one last time.</p>

      <p>No sign of my brother.</p>

      <p>No sign of my husband.</p>

      <p>A strange peace settles over me.</p>

      <p>Maybe my brother made it.</p>

      <p>I hope he did.</p>

      <p>And then one final thought crosses my mind.</p>

      <p>It truly was my last getaway.</p>
    `
  },
  city: {
    meta: 'Record 012 · Lucid · Vividness 9/10',
    title: 'The City Beneath the Water',
    content: `<p>I entered the city through a staircase that continued beneath the ocean. The streets were submerged, but no one seemed to notice. Blue lamps floated above every doorway, and distant music traveled through the water without becoming distorted.</p><p>I realized I was dreaming when I tried to read a street sign and the letters rearranged themselves. I could change the direction of the current, but I could not make the city rise.</p>`
  },
  train: {
    meta: 'Record 011 · Non-lucid · Vividness 8/10',
    title: 'The Train Beyond the Mountains',
    content: `<p>The train had no visible engine and moved silently through a landscape of black mountains. Every passenger held a ticket with my name printed on it, but no one would tell me where we were going.</p><p>When I looked into the window, the glass reflected the empty seat beside me instead of my face.</p>`
  },
  town: {
    meta: 'Record 010 · Lucid · Vividness 10/10',
    title: 'The Town Where Morning Never Came',
    content: `<p>The town stood beside a calm gray sea. Every clock showed 4:17, yet the sky shifted from violet to gold and back again. I became lucid when I noticed the same bird crossing the sky in a perfect loop.</p><p>I tried to force the sun above the horizon. The light grew brighter, but morning never arrived.</p>`
  }
};

const dialog = document.getElementById('dreamDialog');
const dialogMeta = document.getElementById('dialogMeta');
const dialogTitle = document.getElementById('dialogTitle');
const dialogContent = document.getElementById('dialogContent');

document.querySelectorAll('.read-button').forEach((button) => {
  button.addEventListener('click', () => {
    const dream = dreamData[button.dataset.dream];
    dialogMeta.textContent = dream.meta;
    dialogTitle.textContent = dream.title;
    dialogContent.innerHTML = dream.content;
    dialog.showModal();
  });
});

document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  const rect = dialog.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) dialog.close();
});
