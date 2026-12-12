/* =====================================================================
   ADVENT CALENDAR — CONTENT  (Advent 2026: Sun 29 Nov → Fri 25 Dec)
   ---------------------------------------------------------------------
   Only text provided by the Sunday school goes here.

   HOW TO ADD A DAY: copy one of the entries below, paste it after the
   last one, and change the text. Keep the quotation marks and commas.
   - date       = "MM-DD" — the day unlocks on this date.
   - feast      = optional saint's day / feast.
   - title      = the reflection's theme.
   - readings   = optional: the day's readings.
   - reflection = the reflection (a blank line "\n\n" starts a new paragraph).
   - actTitle   = the name of Today's Act.
   - activity   = Today's Act. Lines starting with "- " become a list.
   - img        = optional picture file in assets/days/, e.g. "day-01.jpg".
   Days from 29 Nov to 25 Dec that have no entry yet still appear on the
   calendar, but cannot be opened until their text is added here.
   After editing, bump CACHE_VERSION in sw.js so phones get the update.
   ===================================================================== */

const ENGLISH = [
  // ---------------- First Week of Advent ----------------
  {
    date: "11-29",
    img: "day-01.jpg",
    title: "Stay Awake and Be Ready",
    reflection: "Jesus invites us to stay awake and be ready for His coming. This does not mean living in fear, but living each day with faith and love. Sometimes we become busy with our daily activities and forget God. Advent reminds us to make time for God and prepare our hearts for Jesus. Let us not wait until Christmas to change. Let us begin today.",
    actTitle: "Make Time for God",
    activity: "Spend at least 15 minutes in prayer privately today. Think of one habit that takes you away from God and try to change it."
  },
  {
    date: "11-30",
    img: "day-02.jpg",
    feast: "Feast of St. Andrew, Apostle",
    title: "Come, Follow Me",
    readings: "Romans 10:9–18 | Matthew 4:18–22",
    reflection: "When Jesus called Andrew, he left everything and followed Him. Andrew teaches us to say ‘Yes’ to Jesus without delay. Sometimes we doubt or get so busy with our own plans that we forget to listen to God. Following Jesus means putting Him first and living by His teachings. Like Andrew, we are also called to bring others closer to Jesus.",
    actTitle: "Bring Someone Closer to Christ",
    activity: "Send an encouraging message prepared by you to someone today. Invite someone to pray with you or share a kind word about Jesus with someone."
  },
  {
    date: "12-01",
    img: "day-03.jpg",
    title: "See the World Through God’s Eyes",
    readings: "Isaiah 11:1–10 | Luke 10:21–24",
    reflection: "Isaiah speaks about a world filled with peace and justice. In the Gospel, Jesus reminds us that God reveals Himself to those who are humble. God looks at the heart. Have you ever thought about how God looks at you? He surely respects us no matter who we are. Advent invites us to be humble, respect everyone, and see the goodness in others.",
    actTitle: "Practice Humility",
    activity: "Listen patiently to someone, and do not judge, but treat the person with kindness and respect."
  },
  {
    date: "12-02",
    img: "day-04.jpg",
    title: "Jesus = Compassion",
    readings: "Isaiah 25:6–10a | Matthew 15:29–37",
    reflection: "In the Gospel, Jesus sees the hungry crowd and feels compassion for them. He multiplies the food and feeds them. The miracle here is not the multiplication of bread but the compassion of Jesus. Compassion makes everything great. We do not need to have a lot to help others. Even a small act of compassion can make a difference.",
    actTitle: "Share What You Have",
    activity: "Be sensitive to the needs of someone today. It could be food, your time, your knowledge, or a helping hand."
  },
  {
    date: "12-03",
    img: "day-05.jpg",
    feast: "Memorial of St. Francis Xavier",
    title: "Build Your Life on a Strong Foundation",
    readings: "Isaiah 26:1–6 | Matthew 7:21, 24–27",
    reflection: "Jesus teaches us that it is not enough to listen to His Word; we must put it into practice. Just as a house needs a strong foundation to stand firm, our lives need a strong foundation of faith. Our faith should be seen in the way we speak, behave, and treat others. Everyday life gives us opportunities to live what Jesus teaches us.",
    actTitle: "Practise What Jesus Teaches",
    activity: "Today, make a special effort to:\n- Speak kindly instead of getting angry.\n- Forgive someone instead of holding a grudge.\n- Help at home without waiting to be asked.\n- Be honest, even when it is difficult.\n\nChoose at least one of these actions and put it into practice today."
  },
  {
    date: "12-04",
    img: "day-06.jpg",
    title: "Lord, Open My Eyes",
    readings: "Isaiah 29:17–24 | Matthew 9:27–31",
    reflection: "In today’s Gospel, Jesus gives sight to two blind men who come to Him with faith. Sometimes we fail to notice the people around us who need our help, love, and attention. We may be too busy with our own lives to see their struggles. Advent invites us to open our eyes and become more caring and thoughtful towards others. Let us learn to notice the needs of those around us and respond with love.",
    actTitle: "Look Beyond Yourself",
    activity: "Notice someone who is often ignored or left out. Spend some time with that person and offer a kind word or a helping hand."
  },
  {
    date: "12-05",
    img: "day-07.jpg",
    title: "Freely You Have Received, Freely Give",
    readings: "Isaiah 30:19–21, 23–26 | Matthew 9:35–10:1, 5a, 6–8",
    reflection: "Jesus looks at the people with love and compassion and sends His disciples to help them. He reminds them to give freely what they have freely received. Everything we have is a gift from God. Our talents, time and blessings are meant to be shared with others. We are called to spread God’s love through our actions.",
    actTitle: "Become a Blessing to Someone",
    activity: "Do something good for someone today without expecting anything in return. Help someone, encourage a friend, or pray for someone in need."
  },

  // ---------------- Second Week of Advent ----------------
  {
    date: "12-06",
    img: "day-08.jpg",
    title: "Prepare the Way for Jesus",
    readings: "Isaiah 40:1–5, 9–11 | 2 Peter 3:8–14 | Mark 1:1–8",
    reflection: "John the Baptist calls us to prepare the way of the Lord. Preparing the way for Jesus means more than decorating our homes or getting ready for Christmas. We must also prepare our hearts. Let us remove anything that obstructs the Way to God, such as anger, selfishness, and pride. Let us use this Advent season to renew our relationship with Him and allow His presence to guide our lives.",
    activity: "Identify one bad habit or attitude you need to change. Make a conscious effort today to overcome it and make room for Jesus in your heart."
  },
  {
    date: "12-07",
    img: "day-09.jpg",
    feast: "Memorial of St. Ambrose",
    title: "Help someone get Closer to Jesus",
    readings: "Isaiah 35:1–10 | Luke 5:17–26",
    reflection: "In today's Gospel, some people bring a paralyzed man to Jesus. Their faith and determination help him receive healing. Sometimes people around us need encouragement, support, and someone who will bring them closer to God. We do not always need to do something extraordinary to help another person. A little kindness, a listening ear, or a word of encouragement can make a big difference in someone's life. Let us become instruments of God's love to those who need us.",
    activity: "Reach out to someone lonely, discouraged, or with difficulties. Spend some time listening to that person and offer your support."
  },
  {
    date: "12-08",
    img: "day-10.jpg",
    feast: "Solemnity of the Immaculate Conception of the Blessed Virgin Mary",
    title: "Say YES to God",
    readings: "Genesis 3:9–15, 20 | Ephesians 1:3–6, 11–12 | Luke 1:26–38",
    reflection: "Mary’s words, \"Let it be done to me according to your word,\" show her complete trust and willingness to follow God, though she did not fully understand His plan. Saying YES to God sometimes means putting aside our favourite plans and accepting His. Mary's example teaches us that true faith is not just about believing in God but also trusting Him through our actions. Like Mary, we are also called to say yes to God through our daily choices.",
    activity: "Pray the full Rosary. Think of one area of your life where you find it difficult to follow God's will. Make a decision today to trust Him and do what is right."
  },
  {
    date: "12-09",
    img: "day-11.jpg",
    title: "Find Rest in Jesus",
    readings: "Isaiah 40:25–31 | Matthew 11:28–30",
    reflection: "Jesus invites everyone tired and burdened to come to Him. We often carry worries, disappointments, and responsibilities without turning to God. Jesus reminds us that we do not have to face every difficulty alone. Prayer helps us find peace and reminds us that God never abandons us. Let us learn to depend on Him rather than trying to carry every burden by ourselves. He is always ready to listen and strengthen us.",
    activity: "Spend at least fifteen minutes in silence with Jesus. Share your worries with Him in prayer. Experience the peace of mind that is brought to you."
  },
  {
    date: "12-10",
    img: "day-12.jpg",
    title: "Do Not Be Afraid to Do What Is Right",
    readings: "Isaiah 41:13–20 | Matthew 11:11–15",
    reflection: "The lord wants us to be courageous like John the Baptist. Sometimes we know what is right but hesitate to do it because we are afraid of what others may think. The prophetic role of a Christian is to stand on the right side, not the popular side. We should not allow the opinions or pressure of others to lead us away from our values. God said to Israel, “Fear not, I am the one who helps you.” God is always with us, giving us the courage to live according to His teachings.",
    activity: "Make one courageous choice today. Speak the truth, stand up for someone who is treated unfairly, or refuse to join in something you know is wrong."
  },
  {
    date: "12-11",
    img: "day-13.jpg",
    title: "Examine your conscience",
    readings: "Isaiah 48:17–19 | Matthew 11:16–19",
    reflection: "Jesus points out how people refuse to accept God's message because they are unwilling to change their attitudes. Sometimes we judge others too quickly and find excuses instead of correcting ourselves. True conversion begins when we honestly examine ourselves and allow God to transform our hearts. Let us not be afraid to admit our mistakes and begin again. Advent is a time to become more open to God's guidance.",
    activity: "Take a moment to examine yourself. Identify one mistake you have made and take a practical step to correct it. If necessary, say sorry to someone."
  },
  {
    date: "12-12",
    img: "day-14.jpg",
    title: "Be a Messenger of Hope",
    readings: "Sirach 48:1–4, 9–11 | Matthew 17:10–13",
    reflection: "The prophet Elijah reminds us of the importance of preparing people to welcome the Lord. We too are called to prepare the way for Jesus, not only in our own lives but also in the lives of others. Through our kindness, encouragement and good example, we can help others experience God's love. Let us remember that even a small act of goodness can become a blessing to someone.",
    activity: "Do something that brings joy and hope to another person. Give someone a sincere compliment, encourage a person who is discouraged, or help someone without expecting anything in return."
  },

  // ---------------- Third Week of Advent ----------------
  {
    date: "12-13",
    img: "day-15.jpg",
    title: "Be a Witness to the Light",
    readings: "John 1:6–8, 19–28",
    reflection: "John the Baptist reminds us that he was not the light but came to bear witness to the light. He did not seek attention or recognition for himself. His mission was to help others recognize Jesus. We too are called to be witnesses to Christ. We do not need to preach great sermons or perform extraordinary things. Our kindness, honesty, forgiveness and love can help others experience Jesus.",
    activity: "Appreciate one family member sincerely for something he or she does regularly but rarely receives recognition for."
  },
  {
    date: "12-14",
    img: "day-16.jpg",
    title: "Be Humble Enough to Listen",
    readings: "Matthew 21:23–27",
    reflection: "The chief priests and elders question Jesus about His authority. However, their questions reveal that they are more concerned about protecting their positions than discovering the truth. Sometimes we behave in the same way. We are quick to question others, defend ourselves and prove that we are right. But genuine faith requires humility and an open heart.",
    activity: "If you hear something negative about a neighbour, avoid spreading it. Speak directly and respectfully if clarification is necessary."
  },
  {
    date: "12-15",
    img: "day-17.jpg",
    title: "Actions Speak Louder Than Words",
    readings: "Matthew 21:28–32",
    reflection: "Jesus tells the parable of two sons. One initially refuses to obey his father's request but later changes his mind and goes to work. The other promises to go but does not fulfil his promise. Jesus teaches us that what matters is not merely what we say but what we actually do. It is easy to promise to pray, help others, forgive or change our behaviour. But Christianity must be demonstrated through our daily actions.",
    activity: "Do a household responsibility without waiting for someone to remind you."
  },
  {
    date: "12-16",
    img: "day-18.jpg",
    title: "Recognize Jesus Through His Works",
    readings: "Luke 7:18–23",
    reflection: "John the Baptist sends his disciples to ask Jesus whether He is the expected Messiah. Jesus responds by pointing towards the wonderful things happening through His ministry: the sick are healed, the blind see, and the poor receive good news. Jesus does not simply explain who He is; He demonstrates His identity through His actions. We too must recognise Jesus through the goodness happening around us. More importantly, we must become people through whom others experience His love.",
    activity: "Visit, call or encourage someone who is sick, lonely or discouraged. Become a sign of God's compassion."
  },
  {
    date: "12-17",
    img: "day-19.jpg",
    title: "Everyone Has a Place in God's Plan",
    readings: "Matthew 1:1–17",
    reflection: "Today's Gospel presents the genealogy of Jesus. At first, this long list of names may seem uninteresting. However, it reminds us that Jesus entered human history through generations of ordinary people, with different backgrounds and experiences. God works through human lives and generations to fulfil His plan. No person's life is meaningless, and nobody is beyond the reach of God's grace. We should never underestimate the importance of our own lives or the contribution we can make to God's plan.",
    activity: "Publicly appreciate a person whose contribution is often unnoticed, such as a cleaner, security officer, driver or office assistant."
  },
  {
    date: "12-18",
    img: "day-20.jpg",
    title: "Trust God's Plan",
    readings: "Matthew 1:18–25",
    reflection: "Joseph discovers that Mary is expecting a child. Although he does not fully understand what is happening, he chooses to listen to God's message through the angel and accepts his responsibility. Joseph teaches us an important lesson about faith. We do not always understand everything that happens in our lives. Sometimes God's plan may be different from what we expect. Faith means trusting God even when we cannot see the whole picture.",
    activity: "Think of one situation that is causing you worry or uncertainty. Offer it to God in prayer and consciously practice trusting Him."
  },
  {
    date: "12-19",
    img: "day-21.jpg",
    title: "Nothing Is Impossible for God",
    readings: "Luke 1:5–25",
    reflection: "Today's Gospel tells us about Zechariah and Elizabeth. They had waited a long time for a child, and their situation seemed impossible. Yet God had not forgotten them. The angel announces the birth of John the Baptist, who will prepare the way for the Lord. This reminds us that God's plans unfold in His own time. We should never lose hope simply because our prayers have not yet been answered. Like Zechariah and Elizabeth, we are invited to remain faithful and trust in God's promises.",
    activity: "Identify a family or individual going through a difficult time and offer a specific form of assistance, such as groceries, transport or help with an essential task."
  }
];

// Sinhala (සිංහල) — same fields as above, from "ආගමන සමයේ පළමු සතිය".
const SINHALA = [
  // ---------------- ආගමන සමයේ පළමු සතිය ----------------
  {
    date: "11-29",
    title: "අවදිව සිටින්න. සූදානමින් සිටින්න.",
    reflection: "ජේසුස් වහන්සේගේ පැමිණීම අපේක්ෂාවෙන් අවදිව හා සූදානමින් සිටින ලෙස උන්වහන්සේ අපට ආරාධනා කරන සේක. මෙයින් අදහස් කරන්නේ බියෙන් ජීවත් වීම නොව, සෑම දිනකම විශ්වාසයෙන් හා ප්‍රේමයෙන් ජීවත් වීමයි. ඇතැම් විට අපගේ දෛනික කටයුතුවල කාර්යබහුලත්වය නිසා දෙවියන් වහන්සේට මුල් තැන දීමට අපට අමතක වේ. ආගමන සමය අපට දෙවියන් වහන්සේ වෙනුවෙන් කාලය වෙන් කරමින්, ජේසුස් වහන්සේ පිළිගැනීමට අපගේ හදවත් සූදානම් කරගන්නා ලෙස ආරාධනා කරයි. අපගේ ජීවිත වෙනස් කරගැනීමට නත්තල එනතුරු බලා නොසිටිමු. ඒ වෙනස අදම ආරම්භ කරමු.",
    actTitle: "දෙවියන් වහන්සේ වෙනුවෙන් කාලය වෙන් කරන්න",
    activity: "අද පෞද්ගලික යාච්ඤාව සඳහා අවම වශයෙන් විනාඩි 15ක් වෙන් කරන්න. ඔබව දෙවියන් වහන්සේගෙන් ඈත් කරන එක් පුරුද්දක් ගැන සිතා බලා, එය වෙනස් කරගැනීමට උත්සාහ කරන්න."
  },
  {
    date: "11-30",
    feast: "ශුද්ධ වූ අන්ද්‍රෙව් අපෝස්තුළුවරයාගේ මංගල්‍යය",
    title: "එන්න, මා අනුගමනය කරන්න.",
    readings: "රෝම 10:9–18 | මතෙව් 4:18–22",
    reflection: "ජේසුස් වහන්සේ අන්ද්‍රෙව්තුමාව කැඳවූ විට, ඔහු ප්‍රමාද නොවී සියල්ල අත්හැර උන්වහන්සේ අනුගමනය කළේය. ජේසුස් වහන්සේගේ කැඳවීමට කිසිදු පැකිළීමකින් තොරව පිළිතුරු දීමට අන්ද්‍රෙව්තුමා අපට ආදර්ශයක් සපයයි. ඇතැම් විට අපගේම සැලසුම් හා කටයුතුවල කාර්යබහුල වීම නිසා දෙවියන් වහන්සේගේ හඬට සවන් දීමට අපට අමතක වේ. ජේසුස් වහන්සේ අනුගමනය කිරීම යනු උන්වහන්සේට මුල් තැන දෙමින්, උන්වහන්සේගේ ඉගැන්වීම් අනුව ජීවත් වීමයි. අන්ද්‍රෙව්තුමා මෙන් අප ද අන් අය ජේසුස් වහන්සේ වෙත ළං කිරීමට කැඳවනු ලැබ සිටිමු.",
    actTitle: "කෙනෙකු ජේසුස් වහන්සේ වෙත ළං කරන්න",
    activity: "අද ඔබ විසින්ම සකස් කරගත් දිරිගන්වනසුලු පණිවිඩයක් කෙනෙකුට යවන්න. කෙනෙකුට ඔබ සමඟ යාච්ඤා කිරීමට ආරාධනා කරන්න. නැතහොත් ජේසුස් වහන්සේ පිළිබඳ යහපත් පණිවිඩයක් තවත් කෙනෙකු සමඟ බෙදාගන්න."
  },
  {
    date: "12-01",
    title: "දෙවියන් වහන්සේගේ දෑසින් ලෝකය දෙස බලන්න.",
    readings: "යෙසායා 11:1–10 | ලූක් 10:21–24",
    reflection: "යෙසායා දිවැසිවරයා සාමයෙන් හා යුක්තියෙන් පිරුණු ලෝකයක් පිළිබඳව අනාවැකි පළ කරයි. නිහතමානී සිත් ඇත්තන්ට දෙවියන් වහන්සේ තමන් වහන්සේව හෙළි කරන බව ජේසුස් වහන්සේ අද ශුභාරංචිය තුළින් අපට පෙන්වා දෙන සේක. දෙවියන් වහන්සේ බලන්නේ අපගේ බාහිර පෙනුම හෝ තරාතිරම නොව, අපගේ හදවත දෙසය. දෙවියන් වහන්සේ ඔබ දෙස බලන්නේ කෙසේදැයි ඔබ කවදා හෝ සිතා තිබේද? අප කවුරුන් වුවත්, උන්වහන්සේ අප එකිනෙකාට ප්‍රේම කරන සේක. නිහතමානී වීමටත්, සෑම කෙනෙකුටම ගෞරව කිරීමටත්, අන් අය තුළ ඇති යහපත්කම හඳුනා ගැනීමටත් ආගමන සමය අපට ආරාධනා කරයි.",
    actTitle: "නිහතමානීකම පුරුදු කරන්න",
    activity: "කෙනෙකුට ඉවසිලිවන්තව සවන් දෙන්න. ඔහුගේ හෝ ඇයගේ අදහස් විනිශ්චය නොකර, කරුණාවෙන් හා ගෞරවයෙන් සලකන්න."
  },
  {
    date: "12-02",
    title: "ජේසුස් වහන්සේගේ හදවත කරුණාවෙන් පිරී ඇත.",
    readings: "යෙසායා 25:6–10අ | මතෙව් 15:29–37",
    reflection: "අද ශුභාරංචියේදී කුසගින්නෙන් සිටි ජන සමූහය දුටු ජේසුස් වහන්සේ ඔවුන් කෙරෙහි මහත් අනුකම්පාවක් දැක්වූ සේක. උන්වහන්සේ රොටි වැඩි කර ඔවුන්ට ආහාර ලබා දුන් සේක. මෙම සිදුවීම තුළින් අපට දැකගත හැක්කේ ජේසුස් වහන්සේගේ අසීමිත දයාව හා කරුණාවයි. අන් අයගේ දුක හා අවශ්‍යතා හඳුනාගෙන ඔවුන් වෙනුවෙන් ක්‍රියා කිරීමට අපව පොළඹවන්නේ සැබෑ කරුණාවයි. අන් අයට උපකාර කිරීමට අප සතුව බොහෝ දේ තිබීම අවශ්‍ය නැත. අපගේ කුඩා කරුණාවන්ත ක්‍රියාවකට පවා කෙනෙකුගේ ජීවිතයේ විශාල වෙනසක් ඇති කළ හැකිය.",
    actTitle: "ඔබ සතු දේ අන් අය සමඟ බෙදාගන්න",
    activity: "අද ඔබ අවට සිටින අයගේ අවශ්‍යතා පිළිබඳව සැලකිලිමත් වන්න. ඔබට හැකි පරිදි ආහාරයක්, ඔබගේ කාලය, දැනුම හෝ උපකාරයක් අවශ්‍ය කෙනෙකු සමඟ බෙදාගන්න."
  },
  {
    date: "12-03",
    feast: "ශුද්ධ වූ ෆ්‍රැන්සිස් සේවියර් මුනිතුමාගේ අනුස්මරණය",
    title: "ශක්තිමත් අත්තිවාරමක් මත ඔබේ ජීවිතය ගොඩනඟන්න.",
    readings: "යෙසායා 26:1–6 | මතෙව් 7:21, 24–27",
    reflection: "ජේසුස් වහන්සේගේ වචනයට සවන් දීම පමණක් ප්‍රමාණවත් නොවන බවත්, එය අපගේ ජීවිත තුළ ක්‍රියාවට නැංවිය යුතු බවත් උන්වහන්සේ අපට උගන්වන සේක. නිවසක් ස්ථිරව පවතින්නට ශක්තිමත් අත්තිවාරමක් අවශ්‍ය වන්නා සේම, අපගේ ජීවිතයට ද ශක්තිමත් ඇදහිල්ලක් අවශ්‍ය වේ. අපගේ ඇදහිල්ල අප කතා කරන ආකාරයෙන්, හැසිරෙන ආකාරයෙන් සහ අන් අයට සලකන ආකාරයෙන් පිළිබිඹු විය යුතුය. ජේසුස් වහන්සේගේ ඉගැන්වීම් දිනපතා ජීවිතයට එක් කරගැනීමට අපට බොහෝ අවස්ථාවන් ලැබේ.",
    actTitle: "ජේසුස් වහන්සේගේ ඉගැන්වීම් අනුව ජීවත් වන්න",
    activity: "අද විශේෂයෙන් පහත සඳහන් ක්‍රියාවන්ගෙන් එකක් හෝ කිහිපයක් කිරීමට උත්සාහ කරන්න.\n- කෝපයෙන් ප්‍රතිචාර නොදක්වා, කාරුණිකව කතා කරන්න.\n- අමනාපය සිතේ තබා නොගෙන, කෙනෙකුට සමාව දෙන්න.\n- ඉල්ලා සිටින තුරු බලා නොසිට, නිවසේ වැඩකටයුතුවලට උපකාර කරන්න.\n- අපහසු අවස්ථාවක වුවද සත්‍යය පවසන්න.\n\nමෙම ක්‍රියාවන් අතරින් අවම වශයෙන් එකක් තෝරාගෙන අද එය ක්‍රියාවට නංවන්න."
  },
  {
    date: "12-04",
    title: "ස්වාමීනි, මාගේ දෑස් විවර කළ මැනව!",
    readings: "යෙසායා 29:17–24 | මතෙව් 9:27–31",
    reflection: "අද ශුභාරංචියේදී විශ්වාසයෙන් යුතුව තමන් වහන්සේ වෙත පැමිණි අන්ධ මිනිසුන් දෙදෙනාට ජේසුස් වහන්සේ පෙනීම ලබා දෙන සේක. ඇතැම් විට අප අවට සිටින උපකාරය, ආදරය සහ අවධානය අවශ්‍ය කරන පුද්ගලයන්ව හඳුනා ගැනීමට අපට නොහැකි වේ. අපගේම කටයුතුවල කාර්යබහුලත්වය නිසා අන් අය මුහුණ දෙන දුෂ්කරතා පිළිබඳව අපට අවධානය යොමු කිරීමට නොහැකි විය හැකිය. අන් අයගේ අවශ්‍යතා හඳුනාගෙන ඔවුන් කෙරෙහි වඩාත් සැලකිලිමත් හා කාරුණික වීමට ආගමන සමය අපට ආරාධනා කරයි. අපගේ දෑස් පමණක් නොව, අපගේ හදවත් ද අන් අයගේ දුක හා අවශ්‍යතා කෙරෙහි විවෘත කරගනිමු.",
    actTitle: "ඔබෙන් ඔබ්බට බලා අන් අය ගැන සිතන්න",
    activity: "බොහෝ විට අන් අයගේ අවධානයට ලක් නොවන හෝ තනිව සිටින කෙනෙකු හඳුනාගන්න. අද ඔහු හෝ ඇය සමඟ යම් කාලයක් ගත කරමින්, කාරුණික වචනයක් හෝ උපකාරයක් ලබා දෙන්න."
  },
  {
    date: "12-05",
    title: "ඔබට නොමිලේ ලැබුණු දේ නොමිලේම දෙන්න.",
    readings: "යෙසායා 30:19–21, 23–26 | මතෙව් 9:35–10:1, 5අ, 6–8",
    reflection: "ජේසුස් වහන්සේ ජනතාව දෙස ප්‍රේමයෙන් හා අනුකම්පාවෙන් බලා, ඔවුන්ට උපකාර කිරීම සඳහා තම ශ්‍රාවකයන් යැවූ සේක. තමන්ට නොමිලේ ලැබුණු දේ නොමිලේම ලබා දෙන ලෙස උන්වහන්සේ ඔවුන්ට උපදෙස් දුන් සේක. අප සතු සියල්ල දෙවියන් වහන්සේගෙන් ලැබුණු තිළිණයන්ය. අපගේ දක්ෂතා, කාලය සහ අපට ලැබී ඇති ආශීර්වාද අන් අය සමඟ බෙදාගැනීමට අපි කැඳවනු ලැබ සිටිමු. අපගේ වචනවලින් පමණක් නොව, අපගේ ක්‍රියාවන් තුළින් ද දෙවියන් වහන්සේගේ ප්‍රේමය අන් අය වෙත ගෙන යමු.",
    actTitle: "කෙනෙකුට ආශීර්වාදයක් වන්න",
    activity: "කිසිදු ප්‍රතිලාභයක් බලාපොරොත්තු නොවී අද කෙනෙකු වෙනුවෙන් යහපත් දෙයක් කරන්න. අවශ්‍ය කෙනෙකුට උපකාර කරන්න, මිතුරෙකු දිරිමත් කරන්න, නැතහොත් යම් අවශ්‍යතාවක සිටින කෙනෙකු වෙනුවෙන් යාච්ඤා කරන්න."
  },

  // ---------------- ආගමන සමය දෙවන සතිය ----------------
  {
    date: "12-06",
    title: "ජේසුස් වහන්සේට මඟ සූදානම් කරමු",
    readings: "යෙසායා 40:1–5, 9–11 | 2 පේදුරු 3:8–14 | මාක් 1:1–8",
    reflection: "ස්වාමීන් වහන්සේට මඟ සූදානම් කරන ලෙස ස්නාවක ජුවාම් තුමා අපට ආරාධනා කරයි. ජේසුස් වහන්සේට මඟ සූදානම් කිරීම යනු අපගේ නිවෙස් අලංකාර කිරීමෙන් හෝ නත්තලට සූදානම් වීමෙන් පමණක් සීමා නොවේ. ඒ සඳහා අපගේ හදවත් ද සූදානම් කරගත යුතුය. දෙවියන් වහන්සේ වෙත යන අපගේ ගමනට බාධා වන කෝපය, ආත්මාර්ථකාමීත්වය සහ අහංකාරය වැනි දේවල් අපගේ ජීවිතවලින් ඉවත් කරමු. මෙම ආගමන සමය තුළ දෙවියන් වහන්සේ සමඟ ඇති අපගේ සම්බන්ධතාව අලුත් කරගනිමින්, උන්වහන්සේගේ මඟපෙන්වීම අනුව ජීවත් වීමට අදිටන් කරගනිමු.",
    activity: "ඔබ වෙනස් කරගත යුතු එක් නරක පුරුද්දක් හෝ ආකල්පයක් හඳුනාගන්න. එය ජය ගැනීමට අද දවස පුරාම දැනුවත්ව උත්සාහ කරන්න. එමඟින් ඔබේ හදවත තුළ ජේසුස් වහන්සේට ඉඩක් සලසා දෙන්න."
  },
  {
    date: "12-07",
    feast: "ශු. අම්බ්‍රෝස් මුනිඳුන්ගේ මංගල්‍ය අනුස්මරණය",
    title: "අන් අයව ජේසුස් වහන්සේ වෙත ළං කරමු",
    readings: "යෙසායා 35:1–10 | ලූක් 5:17–26",
    reflection: "අද සුබ අස්නේ අපට හමුවන්නේ අංශභාග රෝගියෙකු ජේසුස් වහන්සේ වෙත රැගෙන එන පිරිසකි. ඔවුන්ගේ විශ්වාසයත් උත්සාහයත් නිසා එම රෝගියාට සුවය ලැබේ. අප අවට සිටින ඇතැම් අයට දිරිගැන්වීම, සහයෝගය සහ දෙවියන් වහන්සේ වෙත ළං වීමට උපකාර කරන කෙනෙකුගේ අවශ්‍යතාව තිබේ. තවත් කෙනෙකුට උපකාර කිරීම සඳහා අප සෑම විටම විශාල දෙයක් කළ යුතු නැත. පුංචි කරුණාවක්, සවන් දීමට ලබා දෙන මොහොතක් හෝ දිරිගන්වන වචනයක් වුවද කෙනෙකුගේ ජීවිතයට විශාල වෙනසක් ඇති කළ හැකිය. අප තුළින් දෙවියන් වහන්සේගේ ප්‍රේමය අන් අයට අත්දකින්නට ඉඩ සලසමු.",
    activity: "තනිකමෙන් සිටින, අධෛර්යයට පත්ව සිටින හෝ යම් දුෂ්කරතාවකට මුහුණ දෙන කෙනෙකු සමඟ සම්බන්ධ වන්න. ඔහුට හෝ ඇයට සවන් දීමටත්, අවශ්‍ය සහයෝගය ලබා දීමටත් කාලය වෙන් කරන්න."
  },
  {
    date: "12-08",
    feast: "නිර්මල පිළිසිඳීමේ මංගල්‍යය",
    title: "දෙවියන් වහන්සේට 'එසේය' කියමු",
    readings: "උත්පත්ති 3:9–15, 20 | එපීස 1:3–6, 11–12 | ලූක් 1:26–38",
    reflection: "\"ඔබ වහන්සේගේ වචනය පරිදි මට සිදු වේවා\" යන මරියතුමියගේ වචන තුළින් දෙවියන් වහන්සේ කෙරෙහි වූ ඇගේ පූර්ණ විශ්වාසයත්, උන්වහන්සේගේ කැමැත්තට අවනත වීමට තිබූ සූදානමත් අපට පැහැදිලි වේ. දෙවියන් වහන්සේගේ සැලැස්ම සම්පූර්ණයෙන් වටහා නොගත්තද ඇය එය විශ්වාසයෙන් පිළිගත්තාය. ඇතැම් අවස්ථාවලදී දෙවියන් වහන්සේට 'එසේය' කීම යනු අපගේම කැමැත්ත සහ සැලසුම් පසෙක තබා උන්වහන්සේගේ කැමැත්ත පිළිගැනීමයි. සැබෑ ඇදහිල්ල යනු දෙවියන් වහන්සේ විශ්වාස කිරීම පමණක් නොව, අපගේ ක්‍රියාවන් තුළින් ද එම විශ්වාසය ප්‍රකාශ කිරීම බව මරියතුමියගේ ආදර්ශය අපට උගන්වයි. එතුමිය මෙන් අපගේ දෛනික ජීවිතයේ තීරණ තුළින් දෙවියන් වහන්සේට 'එසේය' කියන්නට අපි ද උත්සාහ කරමු.",
    activity: "සම්පූර්ණ ජපමාලය උච්චාරණය කරන්න. දෙවියන් වහන්සේගේ කැමැත්ත අනුව ජීවත් වීමට ඔබට අපහසුතාවක් දැනෙන ඔබේ ජීවිතයේ එක් අංශයක් ගැන සිතා බලන්න. එහිදී දෙවියන් වහන්සේ කෙරෙහි විශ්වාසය තබමින් නිවැරදි දේ කිරීමට අද අධිෂ්ඨාන කරගන්න."
  },
  {
    date: "12-09",
    title: "ජේසුස් වහන්සේ තුළ සැනසීම ලබමු",
    readings: "යෙසායා 40:25–31 | මතෙව් 11:28–30",
    reflection: "වෙහෙසට පත්ව සිටින සහ බර උසුලන සියල්ලන්ට තමන් වෙත පැමිණෙන ලෙස ජේසුස් වහන්සේ ආරාධනා කරයි. අප බොහෝ විට අපගේ කනස්සල්ල, කලකිරීම් සහ වගකීම් දෙවියන් වහන්සේ වෙත භාර නොදී තනිවම දරාගැනීමට උත්සාහ කරන්නෙමු. නමුත් සෑම දුෂ්කරතාවකටම අප තනිවම මුහුණ දිය යුතු නැති බව ජේසුස් වහන්සේ අපට සිහිපත් කර දෙයි. යාච්ඤාව තුළින් අපට සිතේ සැනසීම ලබාගත හැකි අතර, දෙවියන් වහන්සේ කිසිවිටෙක අප අත් නොහරින බව ද සිහිපත් වේ. අපගේ සියලු බර තනිවම දරාගැනීමට උත්සාහ කරනවා වෙනුවට ඒවා දෙවියන් වහන්සේට භාර දීමට ඉගෙන ගනිමු. අපට සවන් දීමටත්, ශක්තිය ලබා දීමටත් උන්වහන්සේ සැමවිටම සූදානම්ව සිටින සේක.",
    activity: "අවම වශයෙන් විනාඩි පහළොවක් ජේසුස් වහන්සේ ඉදිරියේ නිහඬව ගත කරන්න. ඔබගේ සියලු කනස්සල්ල හා ගැටලු යාච්ඤාවෙන් උන්වහන්සේට පවසන්න. උන්වහන්සේ තුළින් ලැබෙන සිතේ සැනසීම අත්දකින්න."
  },
  {
    date: "12-10",
    title: "නිවැරදි දේ කිරීමට බිය නොවෙමු",
    readings: "යෙසායා 41:13–20 | මතෙව් 11:11–15",
    reflection: "ස්නාවක ජුවාම් තුමා මෙන් ධෛර්යවත්ව ජීවත් වීමට ස්වාමීන් වහන්සේ අපට ආරාධනා කරයි. ඇතැම් අවස්ථාවලදී නිවැරදි දේ කුමක්දැයි අප දැන සිටියත්, අන් අය අප ගැන කුමක් සිතයිද යන බිය නිසා එය කිරීමට පසුබට වෙමු. කිතුනුවකු ලෙස අප සතු අනාවැකිමය වගකීම වන්නේ ජනප්‍රිය මතය සමඟ නොව, සත්‍යය සහ යුක්තිය සමඟ සිටීමයි. අන් අයගේ අදහස්වලට හෝ බලපෑම්වලට අපගේ වටිනාකම් සහ විශ්වාසයන් වෙනස් කිරීමට ඉඩ නොදිය යුතුය. \"බිය නොවන්න, මම ඔබට උපකාර කරන තැනැත්තා වෙමි\" යනුවෙන් දෙවියන් වහන්සේ ඊශ්‍රායෙල් ජනතාවට පොරොන්දු වූ සේක. උන්වහන්සේගේ ඉගැන්වීම් අනුව ජීවත් වීමට අවශ්‍ය ධෛර්යය දෙවියන් වහන්සේ අපට ලබා දෙන සේක.",
    activity: "අද දවසේ එක් ධෛර්යසම්පන්න තීරණයක් ගන්න. සත්‍යය පවසන්න, අසාධාරණයට ලක්වන කෙනෙකු වෙනුවෙන් පෙනී සිටින්න, නැතහොත් වැරදි බව දන්නා දෙයකට හවුල් වීම ප්‍රතික්ෂේප කරන්න."
  },
  {
    date: "12-11",
    title: "අපගේ හෘද සාක්ෂිය විමසා බලමු",
    readings: "යෙසායා 48:17–19 | මතෙව් 11:16–19",
    reflection: "දෙවියන් වහන්සේගේ පණිවිඩය පිළිගැනීමට මිනිසුන් අකමැති වූයේ ඔවුන්ගේ ආකල්ප වෙනස් කරගැනීමට තිබූ අකමැත්ත නිසා බව ජේසුස් වහන්සේ අද අපට පෙන්වා දෙයි. ඇතැම් අවස්ථාවලදී අපි අන් අයව ඉක්මනින් විනිශ්චය කරන අතර, අපගේම වැරදි නිවැරදි කරගැනීම වෙනුවට ඒවාට නිදහසට කරුණු සොයමු. සැබෑ සිත් හැරීම ආරම්භ වන්නේ අප අප ගැන අවංකව විමසා බලා, අපගේ හදවත් වෙනස් කිරීමට දෙවියන් වහන්සේට ඉඩ දීමෙනි. අපගේ වැරදි පිළිගෙන නැවතත් අලුතින් ආරම්භ කිරීමට බිය නොවෙමු. දෙවියන් වහන්සේගේ මඟපෙන්වීමට වඩාත් විවෘත වීමට මෙම ආගමන සමය අපට ලැබෙන වටිනා අවස්ථාවකි.",
    activity: "මොහොතක් නිහඬව ගත කරමින් ඔබ ගැන අවංකව විමසා බලන්න. ඔබ අතින් සිදු වූ එක් වරදක් හඳුනාගෙන එය නිවැරදි කිරීමට ප්‍රායෝගික පියවරක් ගන්න. අවශ්‍ය නම්, ඔබ අතින් වරදක් වූ කෙනෙකුගෙන් සමාව ඉල්ලන්න."
  },
  {
    date: "12-12",
    title: "බලාපොරොත්තුවේ පණිවිඩකරුවෙකු වෙමු",
    readings: "සිරාක් 48:1–4, 9–11 | මතෙව් 17:10–13",
    reflection: "එලියා දිවැසිවරයාගේ ජීවිතය තුළින් ස්වාමීන් වහන්සේගේ පැමිණීම සඳහා ජනතාව සූදානම් කිරීමේ වැදගත්කම අපට සිහිපත් කර දෙයි. අප ද කැඳවනු ලබන්නේ අපගේ ජීවිත පමණක් නොව, අන් අයගේ ජීවිත ද ජේසුස් වහන්සේ පිළිගැනීමට සූදානම් කිරීම සඳහාය. අපගේ කරුණාවන්තකම, දිරිගැන්වීම සහ යහපත් ආදර්ශය තුළින් අන් අයට දෙවියන් වහන්සේගේ ප්‍රේමය අත්දැකීමට උපකාර කළ හැකිය. අප කරන කුඩා යහපත් ක්‍රියාවක් වුවද තවත් කෙනෙකුගේ ජීවිතයට ආශීර්වාදයක් විය හැකි බව අමතක නොකරමු.",
    activity: "තවත් කෙනෙකුගේ ජීවිතයට සතුටක් සහ බලාපොරොත්තුවක් ගෙන දෙන යමක් කරන්න. කෙනෙකුට අවංක ප්‍රශංසාවක් කරන්න, අධෛර්යයට පත්ව සිටින කෙනෙකුට දිරිගැන්වීමේ වචනයක් පවසන්න, නැතහොත් කිසිදු ප්‍රතිලාභයක් බලාපොරොත්තු නොවී කෙනෙකුට උපකාර කරන්න."
  },

  // ---------------- ආගමන කාලයේ තෙවන සතිය ----------------
  {
    date: "12-13",
    title: "ආලෝකයට සාක්ෂිකරුවෙකු වන්න",
    readings: "ජොහාන් 1:6–8, 19–28",
    reflection: "ස්නාවක ජොහාන් අපට සිහිපත් කර දෙන්නේ ඔහු ආලෝකය නොව, ආලෝකයට සාක්ෂි දැරීමට පැමිණි තැනැත්තා බවයි. ඔහු තමාටම ප්‍රශංසාවක් හෝ පිළිගැනීමක් ලබාගැනීමට උත්සාහ කළේ නැත. ඔහුගේ මෙහෙවර වූයේ අන් අයට ජේසුස් වහන්සේ හඳුනාගැනීමට මඟ පෙන්වීමයි.\n\nඅප ද ක්‍රිස්තුස් වහන්සේට සාක්ෂිකරුවන් වීමට කැඳවනු ලැබ සිටිමු. ඒ සඳහා විශාල ධර්ම දේශනා පැවැත්වීමටවත්, අසාමාන්‍ය දේවල් කිරීමටවත් අවශ්‍ය නැත. අපගේ කරුණාව, අවංකකම, සමාව දීම සහ ප්‍රේමය තුළින් අන් අයට ජේසුස් වහන්සේගේ ප්‍රේමය අත්දැකීමට සැලැස්විය හැකිය.",
    activity: "ඔබගේ පවුලේ සාමාජිකයෙකු දිනපතා නිහඬව ඉටු කරන නමුත් බොහෝවිට ඇගයීමට ලක් නොවන සේවයක් හෝ වගකීමක් වෙනුවෙන් ඔහුට හෝ ඇයට අවංකව ස්තුති කොට අගය කරන්න."
  },
  {
    date: "12-14",
    title: "සවන් දීමට තරම් නිහතමානී වන්න",
    readings: "මතෙව් 21:23–27",
    reflection: "නායක පූජකවරුන් සහ ජනතාවගේ ප්‍රධානීන් ජේසුස් වහන්සේගේ බලය හා අධිකාරිය පිළිබඳව ප්‍රශ්න කරති. එහෙත් ඔවුන්ගේ ප්‍රශ්න තුළින් පෙනී යන්නේ සත්‍යය සොයාගැනීමට වඩා තමන්ගේ තනතුරු හා තත්ත්වයන් ආරක්ෂා කරගැනීමට ඔවුන් වැඩි උනන්දුවක් දක්වන බවයි. සමහර අවස්ථාවලදී අප ද හැසිරෙන්නේ ඒ ආකාරයටමය. අන් අයගේ අදහස්වලට සවන් දීමට පෙර ඔවුන්ව ප්‍රශ්න කිරීමටත්, තමන් නිවැරදි බව ඔප්පු කිරීමටත් අපි ඉක්මන් වෙමු. එහෙත් සැබෑ ඇදහිල්ල සඳහා නිහතමානීකමත්, විවෘත හදවතකුත් අවශ්‍ය වේ.",
    activity: "ඔබගේ අසල්වැසියෙකු පිළිබඳව අයහපත් යමක් අසන්නට ලැබුණහොත් එය තවත් අය සමඟ පතුරුවා හැරීමෙන් වළකින්න. යම් පැහැදිලි කිරීමක් අවශ්‍ය නම්, කෙළින්ම හා ගෞරවයෙන් ඒ පිළිබඳව විමසන්න."
  },
  {
    date: "12-15",
    title: "වචනවලට වඩා ක්‍රියාවන් වැදගත්ය",
    readings: "මතෙව් 21:28–32",
    reflection: "ජේසුස් වහන්සේ පුතුන් දෙදෙනෙකු පිළිබඳ උපමාවක් ඉදිරිපත් කරති. එක් පුතෙක් මුලින් තම පියාගේ ඉල්ලීම ප්‍රතික්ෂේප කළද පසුව තම අදහස වෙනස් කරගෙන වැඩට යයි. අනෙක් පුතා වැඩට යන බවට පොරොන්දු වුවද එම පොරොන්දුව ඉටු නොකරයි. අප වැදගත් කොට සැලකිය යුත්තේ අප පවසන දේ පමණක් නොව, සැබවින්ම අප ක්‍රියාවෙන් ඉටු කරන දේ බව ජේසුස් වහන්සේ අපට උගන්වති. යාච්ඤා කිරීමටත්, අන් අයට උපකාර කිරීමටත්, සමාව දීමටත්, අපගේ හැසිරීම් වෙනස් කරගැනීමටත් අපි පහසුවෙන් පොරොන්දු වෙමු. එහෙත් ක්‍රිස්තියානි ජීවිතය අපගේ දෛනික ක්‍රියාවන් තුළින් ප්‍රකාශ විය යුතුය.",
    activity: "නිවසේ ඔබට පැවරී ඇති එක් වගකීමක් හෝ කාර්යයක්, කිසිවෙකු මතක් කර දෙන තුරු බලා නොසිට, ස්වේච්ඡාවෙන් ඉටු කරන්න."
  },
  {
    date: "12-16",
    title: "ජේසුස් වහන්සේගේ ක්‍රියාවන් තුළින් උන්වහන්සේ හඳුනාගන්න",
    readings: "ලූක් 7:18–23",
    reflection: "ස්නාවක ජොහාන් තම ශ්‍රාවකයන් මඟින් ජේසුස් වහන්සේ වෙත පණිවිඩයක් යවා, පැමිණීමට නියමිත ගැළවුම්කාරයාණන් උන්වහන්සේදැයි විමසයි. ජේසුස් වහන්සේ තමන් වහන්සේගේ මෙහෙවර තුළින් සිදුවන ආශ්චර්යමත් ක්‍රියාවන් පෙන්වා දෙමින් පිළිතුරු දෙති. අන්ධයෝ පෙනීම ලබති, කොර අය ඇවිදිති, රෝගීහු සුවය ලබති, දිළිඳුන්ට සුබාරංචිය දේශනා කරනු ලැබේ. ජේසුස් වහන්සේ තමන් කවුරුන්දැයි වචනවලින් පමණක් නොව, තම ක්‍රියාවන් තුළින් ද ප්‍රකාශ කළ සේක. අප ද අප වටා සිදුවන යහපත් ක්‍රියාවන් තුළින් ජේසුස් වහන්සේගේ පැමිණීම හඳුනාගත යුතුය. ඊටත් වඩා වැදගත් වන්නේ අන් අයට උන්වහන්සේගේ ප්‍රේමය අත්දැකීමට හැකිවන ආකාරයේ පුද්ගලයන් බවට අප පත්වීමයි.",
    activity: "රෝගාතුරව සිටින, තනිව සිටින හෝ අධෛර්යයට පත්ව සිටින කෙනෙකු බැහැදැකීමට හෝ දුරකථනයෙන් කතා කිරීමට කාලය වෙන් කරන්න. ඔවුන්ට දිරිගැන්වීමක් ලබා දෙන්න. දෙවියන් වහන්සේගේ දයානුකම්පාව පෙන්වන පුද්ගලයෙකු වන්න."
  },
  {
    date: "12-17",
    title: "දෙවියන් වහන්සේගේ සැලැස්ම තුළ සෑම කෙනෙකුටම ස්ථානයක් ඇත",
    readings: "මතෙව් 1:1–17",
    reflection: "අද දින සුබාරංචිය තුළ ජේසුස් වහන්සේගේ පෙළපත අපට ඉදිරිපත් කරනු ලැබේ. මුලින් බැලූ විට මෙම නම් ලැයිස්තුව එතරම් වැදගත් නොවන දෙයක් ලෙස පෙනෙන්නට පුළුවන. එහෙත් විවිධ පසුබිම් හා ජීවන අත්දැකීම් ඇති සාමාන්‍ය මිනිසුන්ගේ පරම්පරා ඔස්සේ ජේසුස් වහන්සේ මිනිස් ඉතිහාසයට පිවිසි බව එයින් අපට සිහිපත් කර දෙයි. දෙවියන් වහන්සේ තමන් වහන්සේගේ සැලැස්ම ඉටු කිරීම සඳහා මිනිස් ජීවිත හා පරම්පරා උපයෝගී කරගන්නා සේක. කිසිවෙකුගේ ජීවිතය අර්ථ විරහිත නොවන අතර, කිසිවෙකු දෙවියන් වහන්සේගේ කරුණාවෙන් බැහැර නොවේ. දෙවියන් වහන්සේගේ සැලැස්ම තුළ අපගේ ජීවිතයටත්, අප විසින් ඉටු කරන මෙහෙවරටත් විශාල වටිනාකමක් ඇත.",
    activity: "බොහෝවිට ඇගයීමට ලක් නොවන නමුත් තම සේවය නිහඬව ඉටු කරන පුද්ගලයෙකුට ප්‍රසිද්ධියේ හෝ අවංකව ස්තුතිය පළ කරන්න. උදාහරණයක් ලෙස පවිත්‍රතා සේවකයෙකු, ආරක්ෂක නිලධාරියෙකු, රියැදුරෙකු හෝ කාර්යාල සහායකයෙකු අගය කරන්න."
  },
  {
    date: "12-18",
    title: "දෙවියන් වහන්සේගේ සැලැස්ම කෙරෙහි විශ්වාසය තබන්න",
    readings: "මතෙව් 1:18–25",
    reflection: "මරියාවන් ගැබ්ගෙන සිටින බව ජුසේතුමා දැනගත් විට, සිදුවන්නේ කුමක්දැයි ඔහුට සම්පූර්ණයෙන් අවබෝධ කරගත නොහැකි විය. එහෙත් දේවදූතයා මඟින් ලැබුණු දෙවියන් වහන්සේගේ පණිවිඩයට සවන් දී, තම වගකීම භාරගැනීමට ඔහු තීරණය කළේය. ජුසේතුමාගේ ජීවිතයෙන් අපට වැදගත් පාඩමක් උගත හැකිය. අපගේ ජීවිතයේ සිදුවන සෑම දෙයක්ම අපට සැමවිටම අවබෝධ කරගත නොහැකිය. සමහර අවස්ථාවලදී දෙවියන් වහන්සේගේ සැලැස්ම අප බලාපොරොත්තු වන ආකාරයට වඩා වෙනස් විය හැකිය. සැබෑ ඇදහිල්ල යනු සියල්ල පැහැදිලිව නොපෙනෙන අවස්ථාවලදී පවා දෙවියන් වහන්සේ කෙරෙහි විශ්වාසය තැබීමයි.",
    activity: "ඔබගේ ජීවිතයේ කනස්සල්ලක් හෝ අවිනිශ්චිතතාවක් ඇති කරන එක් කාරණයක් ගැන සිතන්න. එය යාච්ඤාවෙන් දෙවියන් වහන්සේට භාර දෙන්න. සියල්ල උන්වහන්සේගේ අතට භාර කර විශ්වාසයෙන් යුතුව ඉදිරියට යාමට උත්සාහ කරන්න."
  },
  {
    date: "12-19",
    title: "දෙවියන් වහන්සේට සියල්ල කළ හැකිය",
    readings: "ලූක් 1:5–25",
    reflection: "අද දින සුබාරංචිය තුළ සෙකරියස්තුමා සහ එලිසබෙත්තුමිය පිළිබඳව අපට අසන්නට ලැබේ. ඔවුහු දරුවෙකු ලැබීමේ බලාපොරොත්තුවෙන් දිගු කාලයක් බලා සිටියහ. ඔවුන්ගේ තත්ත්වය අනුව එය තවදුරටත් සිදුවිය නොහැකි දෙයක් සේ පෙනුණි. එහෙත් දෙවියන් වහන්සේ ඔවුන් අමතක කර නොතිබූ සේක. ස්වාමින් වහන්සේගේ මාර්ගය සූදානම් කරන ස්නාවක ජොහාන්ගේ උපත පිළිබඳ පණිවිඩය දේවදූතයා විසින් ප්‍රකාශ කරනු ලැබේ. දෙවියන් වහන්සේගේ සැලසුම් උන්වහන්සේගේ නියමිත කාලය තුළ ඉටු වන බව මෙයින් අපට සිහිපත් කර දෙයි. අපගේ යාච්ඤාවලට පිළිතුරු ලැබීම ප්‍රමාද වන විට පවා අප බලාපොරොත්තු අත් නොහැරිය යුතුය. සෙකරියස්තුමා සහ එලිසබෙත්තුමිය මෙන් අප ද දෙවියන් වහන්සේගේ පොරොන්දු කෙරෙහි විශ්වාසයෙන් හා නොසැලෙන ඇදහිල්ලෙන් සිටීමට කැඳවනු ලබමු.",
    activity: "යම් දුෂ්කරතාවකට මුහුණ දී සිටින පවුලක් හෝ පුද්ගලයෙකු හඳුනාගෙන ඔවුන්ට ප්‍රායෝගික උපකාරයක් ලබා දෙන්න. උදාහරණයක් ලෙස වියළි ආහාර ද්‍රව්‍ය ලබාදීම, ගමන් පහසුකම් සැලසීම හෝ ඔවුන්ගේ අත්‍යවශ්‍ය කාර්යයක් ඉටුකර දීමට උපකාර කිරීම වැනි දෙයක් කරන්න."
  }
];

// Tamil (தமிழ்) — same fields, from "திருவருகைக் காலத்தின் முதல் வாரம்".
const TAMIL = [
  // ---------------- திருவருகைக் காலத்தின் முதல் வாரம் ----------------
  {
    date: "11-29",
    title: "விழிப்பாயிருந்து தயாராக இருங்கள்",
    reflection: "இயேசுவின் வருகைக்காக நாம் விழிப்பாயிருந்து தயாராக இருக்க வேண்டும் என்று இயேசு நமக்கு அழைப்பு விடுக்கிறார். இது பயத்துடன் வாழ வேண்டும் என்பதைக் குறிக்கவில்லை. மாறாக, ஒவ்வொரு நாளும் விசுவாசத்துடனும் அன்புடனும் வாழ வேண்டும் என்பதையே குறிக்கிறது.\n\nசில நேரங்களில் நமது அன்றாட வேலைகளிலும் பொறுப்புகளிலும் மூழ்கி, இறைவனை மறந்து விடுகிறோம். திருவருகைக் காலம் இறைவனுக்காக நேரத்தை ஒதுக்கவும், இயேசுவை வரவேற்க நமது இதயங்களைத் தயார்படுத்தவும் நமக்கு நினைவூட்டுகிறது.\n\nகிறிஸ்துமஸ் வரும் வரை நமது வாழ்க்கையில் மாற்றத்தை ஏற்படுத்தக் காத்திருக்க வேண்டாம். அந்த மாற்றத்தை இன்றே ஆரம்பிப்போம்.",
    actTitle: "இறைவனுக்காக நேரத்தை ஒதுக்குவோம்",
    activity: "இன்று குறைந்தது 15 நிமிடங்களாவது தனிமையில் இறைவனுடன் செபத்தில் செலவிடுங்கள். உங்களை இறைவனிடமிருந்து விலகச் செய்யும் ஒரு பழக்கத்தைச் சிந்தித்து, அதனை மாற்ற முயற்சி செய்யுங்கள்."
  },
  {
    date: "11-30",
    feast: "திருத்தூதர் புனித அந்திரேயாவின் திருநாள்",
    title: "வாரும், என்னைப் பின்தொடருங்கள்",
    readings: "உரோமையர் 10:9–18 | மத்தேயு 4:18–22",
    reflection: "இயேசு அந்திரேயாவை அழைத்தபோது, அவர் அனைத்தையும் விட்டுவிட்டு இயேசுவைப் பின்தொடர்ந்தார். இயேசுவுக்கு எவ்விதத் தாமதமுமின்றி 'ஆம்' என்று பதிலளிக்க வேண்டும் என்பதைப் புனித அந்திரேயா நமக்குக் கற்றுத் தருகிறார்.\n\nசில நேரங்களில் நாம் சந்தேகப்படுகிறோம் அல்லது நமது சொந்தத் திட்டங்களிலும் வேலைகளிலும் மூழ்கி இறைவனின் குரலைக் கேட்க மறந்து விடுகிறோம். இயேசுவைப் பின்பற்றுவது என்பது அவருக்கு முதலிடம் கொடுத்து, அவரது போதனைகளின்படி வாழ்வதாகும்.\n\nபுனித அந்திரேயாவைப் போல நாமும் மற்றவர்களை இயேசுவின் அருகில் அழைத்துச் செல்ல அழைக்கப்பட்டுள்ளோம்.",
    actTitle: "ஒருவரை கிறிஸ்துவின் அருகில் அழைத்துச் செல்வோம்",
    activity: "இன்று நீங்களாகவே தயாரித்த ஓர் ஊக்கமளிக்கும் செய்தியை ஒருவருக்கு அனுப்புங்கள். உங்களுடன் இணைந்து செபிக்க ஒருவரை அழையுங்கள் அல்லது இயேசுவைப் பற்றிய ஓர் அன்பான வார்த்தையை ஒருவருடன் பகிர்ந்து கொள்ளுங்கள்."
  },
  {
    date: "12-01",
    title: "இறைவனின் பார்வையில் உலகைப் பார்ப்போம்",
    readings: "எசாயா 11:1–10 | லூக்கா 10:21–24",
    reflection: "அமைதியும் நீதியும் நிறைந்த ஓர் உலகத்தைப் பற்றி இறைவாக்கினர் எசாயா எடுத்துரைக்கிறார். தாழ்மையான உள்ளம் கொண்டவர்களுக்கே இறைவன் தம்மை வெளிப்படுத்துகிறார் என்பதை இயேசு நற்செய்தியில் நமக்கு நினைவூட்டுகிறார்.\n\nஇறைவன் நமது வெளித்தோற்றத்தை விட இதயத்தையே பார்க்கிறார். இறைவன் உங்களை எவ்வாறு பார்க்கிறார் என்று நீங்கள் எப்போதாவது சிந்தித்ததுண்டா? நாம் யாராக இருந்தாலும், நம்மை அவர் அன்புடனும் மதிப்புடனும் பார்க்கிறார்.\n\nதிருவருகைக் காலம் தாழ்மையுடன் வாழவும், ஒவ்வொருவரையும் மதிக்கவும், மற்றவர்களிடம் காணப்படும் நன்மைகளை உணரவும் நமக்கு அழைப்பு விடுக்கிறது.",
    actTitle: "தாழ்மையைப் பழகுவோம்",
    activity: "இன்று ஒருவரின் கருத்தைக் பொறுமையுடன் செவிமடுங்கள். அவரைத் தீர்ப்பிடாமல், அன்புடனும் மரியாதையுடனும் நடத்துங்கள்."
  },
  {
    date: "12-02",
    title: "இயேசு = இரக்கம்",
    readings: "எசாயா 25:6–10அ | மத்தேயு 15:29–37",
    reflection: "நற்செய்தியில், பசியுடன் இருந்த மக்களைக் கண்ட இயேசு அவர்கள் மீது ஆழ்ந்த இரக்கம் கொள்கிறார். அவர் அப்பங்களைப் பெருகச் செய்து மக்களுக்கு உணவளிக்கிறார்.\n\nஇங்கு நாம் உணர வேண்டிய மிகப்பெரிய அதிசயம் அப்பங்கள் பெருகியதல்ல; மாறாக, இயேசுவின் ஆழ்ந்த இரக்கமே ஆகும்.\n\nஇரக்கமுள்ள இதயம் நம்மால் செய்யப்படும் ஒவ்வொரு செயலையும் சிறப்பானதாக மாற்றுகிறது. மற்றவர்களுக்கு உதவுவதற்கு நம்மிடம் அதிகமான செல்வமோ பொருட்களோ இருக்க வேண்டிய அவசியமில்லை. நம்மால் செய்யப்படும் ஒரு சிறிய இரக்கச் செயலும் ஒருவரின் வாழ்க்கையில் பெரிய மாற்றத்தை ஏற்படுத்தலாம்.",
    actTitle: "உங்களிடம் இருப்பதைப் பகிர்ந்து கொள்வோம்",
    activity: "இன்று ஒருவருடைய தேவைகளைக் கவனியுங்கள். அது உணவாகவோ, உங்கள் நேரமாகவோ, அறிவாகவோ அல்லது உதவும் கரமாகவோ இருக்கலாம். உங்களால் முடிந்ததை மற்றவர்களுடன் பகிர்ந்து கொள்ளுங்கள்."
  },
  {
    date: "12-03",
    feast: "புனித பிரான்சிஸ் சவேரியாரின் நினைவுத் திருநாள்",
    title: "உறுதியான அடித்தளத்தின் மீது நமது வாழ்க்கையைக் கட்டியெழுப்புவோம்",
    readings: "எசாயா 26:1–6 | மத்தேயு 7:21, 24–27",
    reflection: "இறைவார்த்தையைக் கேட்பது மட்டுமே போதாது; அதன்படி நாம் செயல்படவும் வேண்டும் என்று இயேசு நமக்குக் கற்பிக்கிறார்.\n\nஒரு வீடு உறுதியாக நிலைத்து நிற்பதற்கு வலுவான அடித்தளம் அவசியம். அதுபோலவே, நமது வாழ்க்கையும் விசுவாசம் என்னும் உறுதியான அடித்தளத்தின் மீது கட்டியெழுப்பப்பட வேண்டும்.\n\nநமது விசுவாசம் நாம் பேசும் வார்த்தைகளிலும், நடந்துகொள்ளும் விதத்திலும், மற்றவர்களை நடத்தும் முறையிலும் வெளிப்பட வேண்டும்.\n\nஅன்றாட வாழ்க்கையின் ஒவ்வொரு தருணமும் இயேசுவின் போதனைகளைச் செயல்படுத்த நமக்குக் கிடைக்கும் ஒரு வாய்ப்பாகும்.",
    actTitle: "இயேசுவின் போதனைகளின்படி செயல்படுவோம்",
    activity: "இன்று பின்வரும் செயல்களில் குறைந்தது ஒன்றையாவது சிறப்பாகச் செய்ய முயற்சி செய்யுங்கள்:\n- கோபப்படுவதற்குப் பதிலாக அன்பான வார்த்தைகளைப் பேசுங்கள்.\n- மனக்கசப்பை வைத்திருப்பதற்குப் பதிலாக ஒருவரை மன்னியுங்கள்.\n- வீட்டில் யாராவது கேட்கும் வரை காத்திருக்காமல், நீங்களாகவே உதவி செய்யுங்கள்.\n- கடினமாக இருந்தாலும் நேர்மையாக நடந்துகொள்ளுங்கள்.\n\nஇந்தச் செயல்களில் குறைந்தது ஒன்றையாவது இன்று உங்கள் வாழ்க்கையில் நடைமுறைப்படுத்துங்கள்."
  },
  {
    date: "12-04",
    title: "ஆண்டவரே, என் கண்களைத் திறந்தருளும்",
    readings: "எசாயா 29:17–24 | மத்தேயு 9:27–31",
    reflection: "இன்றைய நற்செய்தியில், நம்பிக்கையுடன் தம்மிடம் வந்த பார்வையற்ற இருவருக்கும் இயேசு பார்வையளிக்கிறார்.\n\nசில நேரங்களில் நம்மைச் சுற்றியுள்ள உதவி, அன்பு மற்றும் கவனம் தேவைப்படும் மனிதர்களைக் கவனிக்கத் தவறிவிடுகிறோம். நமது சொந்த வாழ்க்கையின் வேலைப்பளுவில் மூழ்கி, மற்றவர்களின் துன்பங்களையும் தேவைகளையும் காணத் தவறுகிறோம்.\n\nதிருவருகைக் காலம் நமது கண்களைத் திறந்து, மற்றவர்களிடம் அதிக அக்கறையும் கரிசனையும் காட்டும் மனிதர்களாக வாழ நமக்கு அழைப்பு விடுக்கிறது.\n\nநம்மைச் சுற்றியுள்ளவர்களின் தேவைகளைக் கவனித்து, அன்புடன் பதிலளிக்கக் கற்றுக்கொள்வோம்.",
    actTitle: "உங்களைத் தாண்டி மற்றவர்களையும் கவனிப்போம்",
    activity: "பெரும்பாலும் மற்றவர்களால் கவனிக்கப்படாமல் அல்லது ஒதுக்கப்பட்டு இருக்கும் ஒருவரைக் கவனியுங்கள். அவருடன் சிறிது நேரம் செலவிடுங்கள். அன்பான வார்த்தை ஒன்றைக் கூறுங்கள் அல்லது உங்களால் முடிந்த உதவியைச் செய்யுங்கள்."
  },
  {
    date: "12-05",
    title: "இலவசமாகப் பெற்றுக்கொண்டீர்கள்; இலவசமாகக் கொடுங்கள்",
    readings: "எசாயா 30:19–21, 23–26 | மத்தேயு 9:35–10:1, 5அ, 6–8",
    reflection: "இயேசு மக்களை அன்புடனும் இரக்கத்துடனும் நோக்கி, அவர்களுக்கு உதவுவதற்காகத் தமது சீடர்களை அனுப்புகிறார். நீங்கள் இலவசமாகப் பெற்றுக்கொண்டதை இலவசமாகக் கொடுங்கள் என்று அவர்களுக்கு நினைவூட்டுகிறார்.\n\nநம்மிடம் இருப்பவை அனைத்தும் இறைவன் நமக்கு வழங்கிய கொடைகளாகும். நமது திறமைகள், நேரம் மற்றும் ஆசீர்வாதங்கள் அனைத்தும் மற்றவர்களுடன் பகிர்ந்து கொள்வதற்காகவே நமக்குக் கொடுக்கப்பட்டுள்ளன.\n\nநமது செயல்களின் மூலம் இறைவனின் அன்பை மற்றவர்களுக்குப் பரப்ப நாம் அழைக்கப்பட்டுள்ளோம்.",
    actTitle: "ஒருவருக்கு ஆசீர்வாதமாக மாறுவோம்",
    activity: "இன்று எவ்விதப் பிரதிபலனையும் எதிர்பார்க்காமல் ஒருவருக்கு நன்மை செய்யுங்கள். ஒருவருக்கு உதவுங்கள், நண்பர் ஒருவரை உற்சாகப்படுத்துங்கள் அல்லது தேவையில் இருக்கும் ஒருவருக்காகச் செபியுங்கள்."
  },

  // ---------------- திருவருகைக் காலத்தின் இரண்டாம் வாரம் ----------------
  {
    date: "12-06",
    title: "இயேசுவுக்காக வழியை ஆயத்தப்படுத்துவோம்",
    readings: "எசாயா 40:1–5, 9–11 | 2 பேதுரு 3:8–14 | மாற்கு 1:1–8",
    reflection: "ஆண்டவரின் வழியை ஆயத்தப்படுத்துமாறு திருமுழுக்கு யோவான் நம்மை அழைக்கின்றார். இயேசுவுக்காக வழியை ஆயத்தப்படுத்துவது என்பது நமது வீடுகளை அலங்கரிப்பதோ அல்லது கிறிஸ்துமஸுக்குத் தயாராவதோ மட்டுமல்ல. நமது இதயங்களையும் ஆயத்தப்படுத்த வேண்டும். கோபம், சுயநலம், அகந்தை போன்றவை கடவுளை நோக்கிச் செல்லும் வழியில் தடையாக இருப்பவற்றை நம்மிடமிருந்து அகற்றுவோம். இந்தத் திருவருகைக் காலத்தைப் பயன்படுத்தி அவருடனான நமது உறவைப் புதுப்பித்து, அவரது பிரசன்னம் நமது வாழ்வை வழிநடத்த அனுமதிப்போம்.",
    activity: "நீங்கள் மாற்றிக்கொள்ள வேண்டிய ஒரு தீய பழக்கத்தையோ மனப்பாங்கையோ அடையாளம் காணுங்கள். அதனை வெல்வதற்கு இன்று மனப்பூர்வமான முயற்சியை மேற்கொண்டு, உங்கள் இதயத்தில் இயேசுவுக்கு இடமளியுங்கள்."
  },
  {
    date: "12-07",
    feast: "புனித அம்புரோசியாரின் நினைவுநாள்",
    title: "ஒருவரை இயேசுவுக்கு இன்னும் நெருக்கமாகக் கொண்டுவர உதவுவோம்",
    readings: "எசாயா 35:1–10 | லூக்கா 5:17–26",
    reflection: "இன்றைய நற்செய்தியில், சிலர் முடக்குவாதமுற்ற ஒருவரை இயேசுவிடம் கொண்டுவருகின்றனர். அவர்களுடைய விசுவாசமும் விடாமுயற்சியும் அந்த மனிதர் குணமடைய உதவுகின்றன. சில வேளைகளில் நம்மைச் சுற்றியுள்ளவர்களுக்கு ஊக்கமும் ஆதரவும், கடவுளிடம் அவர்களை அழைத்துச் செல்லும் ஒருவரும் தேவைப்படுகின்றனர். மற்றொருவருக்கு உதவுவதற்கு நாம் எப்போதும் பெரிய காரியங்களைச் செய்ய வேண்டியதில்லை. சிறியதொரு அன்புச் செயல், அவர் சொல்வதைக் கவனமாகக் கேட்பது அல்லது ஊக்கமளிக்கும் ஒரு வார்த்தை கூட ஒருவருடைய வாழ்வில் பெரிய மாற்றத்தை ஏற்படுத்தலாம். நமக்குத் தேவைப்படும் மக்களுக்கு இறைவனின் அன்பை எடுத்துச் செல்லும் கருவிகளாக மாறுவோம்.",
    activity: "தனிமையில் இருப்பவர், மனமுடைந்தவர் அல்லது ஏதேனும் சிரமங்களை எதிர்கொள்பவர் ஒருவரைத் தொடர்புகொள்ளுங்கள். அவருடன் சிறிது நேரம் செலவிட்டு, அவர் சொல்வதைக் கவனமாகக் கேட்டு, உங்களால் இயன்ற ஆதரவை வழங்குங்கள்."
  },
  {
    date: "12-08",
    feast: "அமல உற்பவியான தூய கன்னி மரியாவின் பெருவிழா",
    title: "கடவுளுக்கு “ஆம்” என்று சொல்வோம்",
    readings: "தொடக்க நூல் 3:9–15, 20 | எபேசியர் 1:3–6, 11–12 | லூக்கா 1:26–38",
    reflection: "“உமது வார்த்தையின்படியே எனக்கு நிகழட்டும்” என்ற மரியாவின் வார்த்தைகள், கடவுளின் திட்டத்தை முழுமையாகப் புரிந்துகொள்ளாவிட்டாலும், அவர்மீது அவர் கொண்டிருந்த முழுமையான நம்பிக்கையையும் கீழ்ப்படிதலையும் வெளிப்படுத்துகின்றன. சில வேளைகளில் கடவுளுக்கு “ஆம்” என்று சொல்வது, நமக்குப் பிடித்தமான திட்டங்களை ஒதுக்கிவிட்டு, அவரது திட்டங்களை ஏற்றுக்கொள்வதைக் குறிக்கின்றது. உண்மையான விசுவாசம் என்பது கடவுளை நம்புவதோடு மட்டுமல்லாமல், நமது செயல்களின் மூலமும் அவரை நம்புவதைக் குறிக்கின்றது என்பதை மரியாவின் முன்மாதிரி நமக்குக் கற்பிக்கின்றது. மரியாவைப் போல நாமும் நமது அன்றாடத் தெரிவுகளின் மூலம் கடவுளுக்கு “ஆம்” என்று சொல்ல அழைக்கப்படுகின்றோம்.",
    activity: "முழு ஜெபமாலையையும் செபியுங்கள். கடவுளின் திருவுளத்தின்படி நடப்பதில் உங்களுக்கு கடினமாக இருக்கும் உங்கள் வாழ்வின் ஒரு பகுதியைப் பற்றி சிந்தியுங்கள். அவர்மீது நம்பிக்கை வைத்து, சரியானதைச் செய்வதற்கு இன்று ஒரு தீர்மானத்தை எடுங்கள்."
  },
  {
    date: "12-09",
    title: "இயேசுவில் இளைப்பாறுதலைக் கண்டடைவோம்",
    readings: "எசாயா 40:25–31 | மத்தேயு 11:28–30",
    reflection: "சோர்வுற்று, சுமைகளைச் சுமப்போர் அனைவரும் தம்மிடம் வருமாறு இயேசு அழைக்கின்றார். நாம் அடிக்கடி கவலைகள், ஏமாற்றங்கள் மற்றும் பொறுப்புகளைச் சுமந்துகொண்டு, கடவுளிடம் திரும்பாமல் இருக்கின்றோம். ஒவ்வொரு சிரமத்தையும் நாம் தனியாக எதிர்கொள்ள வேண்டியதில்லை என்பதை இயேசு நமக்கு நினைவூட்டுகின்றார். செபம் நமக்கு அமைதியைத் தருவதோடு, கடவுள் ஒருபோதும் நம்மைக் கைவிடுவதில்லை என்பதையும் நினைவூட்டுகின்றது. எல்லாச் சுமைகளையும் நாமே சுமக்க முயற்சிப்பதற்குப் பதிலாக, அவரைச் சார்ந்து வாழக் கற்றுக்கொள்வோம். அவர் எப்போதும் நமது செபங்களைக் கேட்கவும், நம்மைப் பலப்படுத்தவும் தயாராக இருக்கின்றார்.",
    activity: "இயேசுவுடன் அமைதியாகக் கழிப்பதற்கு குறைந்தது பதினைந்து நிமிடங்களை ஒதுக்குங்கள். உங்கள் கவலைகளைச் செபத்தில் அவரிடம் எடுத்துரையுங்கள். அவர் தரும் மன அமைதியை அனுபவியுங்கள்."
  },
  {
    date: "12-10",
    title: "சரியானதைச் செய்ய அஞ்சாதிருப்போம்",
    readings: "எசாயா 41:13–20 | மத்தேயு 11:11–15",
    reflection: "திருமுழுக்கு யோவானைப் போலத் துணிவுடன் இருக்குமாறு ஆண்டவர் நம்மை அழைக்கின்றார். சில வேளைகளில் எது சரியானது என்பதை நாம் அறிந்திருந்தாலும், மற்றவர்கள் என்ன நினைப்பார்கள் என்ற பயத்தினால் அதைச் செய்யத் தயங்குகின்றோம். ஒரு கிறிஸ்தவரின் இறைவாக்குப் பணியானது, பிரபலமான பக்கத்தில் நிற்பதல்ல; சரியான பக்கத்தில் நிற்பதாகும். மற்றவர்களின் கருத்துக்களும் அழுத்தங்களும் நமது மதிப்புகளிலிருந்து நம்மை விலகச் செய்ய அனுமதிக்கக்கூடாது. “அஞ்சாதே, உனக்குத் துணையாக இருப்பவர் நானே” என்று கடவுள் இஸ்ரயேல் மக்களிடம் கூறினார். அவரது போதனைகளின்படி வாழ்வதற்குத் தேவையான துணிவை அளித்து, கடவுள் எப்போதும் நம்முடன் இருக்கின்றார்.",
    activity: "இன்று துணிவான ஒரு முடிவை எடுங்கள். உண்மையைப் பேசுங்கள், அநியாயமாக நடத்தப்படும் ஒருவருக்காகக் குரல் கொடுங்கள் அல்லது தவறு என்று உங்களுக்குத் தெரிந்த ஒரு செயலில் பங்கேற்க மறுத்துவிடுங்கள்."
  },
  {
    date: "12-11",
    title: "நமது மனச்சாட்சியை ஆராய்வோம்",
    readings: "எசாயா 48:17–19 | மத்தேயு 11:16–19",
    reflection: "கடவுளுடைய செய்தியை ஏற்றுக்கொள்ள மக்கள் தங்களது மனப்பாங்குகளை மாற்ற விரும்பாததால் அதை நிராகரிக்கின்றார்கள் என்பதை இயேசு சுட்டிக்காட்டுகின்றார். சில வேளைகளில் நாம் மற்றவர்களை மிக விரைவாகத் தீர்ப்பிடுகின்றோம். நம்மைத் திருத்திக்கொள்வதற்குப் பதிலாக, நமது தவறுகளுக்குச் சாக்குப்போக்குகளைத் தேடுகின்றோம். உண்மையான மனமாற்றம் என்பது நம்மை நேர்மையாக ஆராய்ந்து, கடவுள் நமது இதயங்களை மாற்ற அனுமதிப்பதிலிருந்து தொடங்குகின்றது. நமது தவறுகளை ஒப்புக்கொண்டு மீண்டும் புதிதாகத் தொடங்குவதற்கு நாம் அஞ்ச வேண்டாம். கடவுளின் வழிகாட்டுதலை இன்னும் திறந்த மனதுடன் ஏற்றுக்கொள்வதற்கான காலமே திருவருகைக் காலம்.",
    activity: "சிறிது நேரம் உங்களை நீங்களே ஆராயுங்கள். நீங்கள் செய்த ஒரு தவறை அடையாளம் கண்டு, அதனைச் சரிசெய்வதற்கு நடைமுறையில் ஒரு முயற்சியை மேற்கொள்ளுங்கள். தேவைப்பட்டால், ஒருவரிடம் மன்னிப்புக் கேளுங்கள்."
  },
  {
    date: "12-12",
    title: "நம்பிக்கையின் தூதுவர்களாக இருப்போம்",
    readings: "சீராக் 48:1–4, 9–11 | மத்தேயு 17:10–13",
    reflection: "இறைவாக்கினர் எலியா, ஆண்டவரை வரவேற்பதற்காக மக்களை ஆயத்தப்படுத்துவதன் முக்கியத்துவத்தை நமக்கு நினைவூட்டுகின்றார். நமது வாழ்வில் மட்டுமல்லாமல், மற்றவர்களின் வாழ்விலும் இயேசுவுக்காக வழியை ஆயத்தப்படுத்த நாம் அழைக்கப்படுகின்றோம். நமது அன்பு, ஊக்கம் மற்றும் நற்செயல்களின் முன்மாதிரியின் மூலம் மற்றவர்கள் கடவுளின் அன்பை அனுபவிக்க உதவ முடியும். ஒரு சிறிய நற்செயல் கூட ஒருவருக்கு ஆசீர்வாதமாக அமையலாம் என்பதை நினைவில் கொள்வோம்.",
    activity: "மற்றொருவருக்கு மகிழ்ச்சியையும் நம்பிக்கையையும் அளிக்கும் ஒரு செயலைச் செய்யுங்கள். ஒருவருக்கு மனமார்ந்த பாராட்டைத் தெரிவியுங்கள், மனமுடைந்த ஒருவரை ஊக்கப்படுத்துங்கள் அல்லது எதையும் எதிர்பார்க்காமல் ஒருவருக்கு உதவுங்கள்."
  },

  // ---------------- திருவருகைக் காலத்தின் மூன்றாம் வாரம் ----------------
  {
    date: "12-13",
    title: "ஒளிக்குச் சாட்சியாக இருங்கள்",
    readings: "யோவான் 1:6–8, 19–28",
    reflection: "யோவான் திருமுழுக்கு, தான் ஒளியல்ல, மாறாக அந்த ஒளிக்குச் சான்று பகர வந்தவர் என்பதை நமக்கு நினைவூட்டுகிறார். அவர் தனக்கென புகழையோ, அங்கீகாரத்தையோ தேடவில்லை. இயேசுவை மற்றவர்கள் அறிந்துகொள்ள உதவுவதே அவருடைய பணியாக இருந்தது.\n\nநாமும் கிறிஸ்துவுக்குச் சாட்சிகளாக வாழ அழைக்கப்பட்டுள்ளோம். இதற்காக நாம் பெரிய மறையுரைகளை நிகழ்த்தவோ, அசாதாரணமான செயல்களைச் செய்யவோ தேவையில்லை. நமது அன்பு, நேர்மை, மன்னிக்கும் மனப்பான்மை மற்றும் பிறர்மீது காட்டும் கருணை ஆகியவற்றின் வழியாக மற்றவர்கள் இயேசுவை அனுபவிக்க உதவ முடியும்.",
    activity: "குடும்ப உறுப்பினர் ஒருவர் வழக்கமாகச் செய்யும், ஆனால் பெரும்பாலும் பாராட்டப்படாமல் போகும் ஒரு செயலுக்காக அவரை மனதாரப் பாராட்டுங்கள்."
  },
  {
    date: "12-14",
    title: "தாழ்மையுடன் செவிசாய்க்கக் கற்றுக்கொள்ளுங்கள்",
    readings: "மத்தேயு 21:23–27",
    reflection: "தலைமைக் குருக்களும் மூப்பர்களும் இயேசுவின் அதிகாரத்தைக் குறித்து அவரிடம் கேள்வி எழுப்புகின்றனர். ஆனால் அவர்களுடைய கேள்விகள் உண்மையை அறிந்துகொள்வதைவிட, தங்களுடைய பதவிகளையும் அதிகாரத்தையும் பாதுகாத்துக்கொள்வதிலேயே அவர்கள் அதிக அக்கறை கொண்டிருந்ததை வெளிப்படுத்துகின்றன.\n\nசில வேளைகளில் நாமும் இதேபோன்று நடந்துகொள்கிறோம். பிறரைக் கேள்வி கேட்பதற்கும், நம்மை நியாயப்படுத்துவதற்கும், நாம் சொல்வதே சரி என்று நிரூபிப்பதற்கும் விரைவாக முன்வருகிறோம். ஆனால் உண்மையான விசுவாசத்திற்கு தாழ்மையும் திறந்த மனமும் அவசியமாகின்றன.",
    activity: "அயலவர் ஒருவரைப் பற்றிய எதிர்மறையான செய்தியை நீங்கள் கேள்விப்பட்டால், அதனை மற்றவர்களிடம் பரப்புவதைத் தவிருங்கள். விளக்கம் தேவைப்பட்டால், சம்பந்தப்பட்டவரிடம் நேரடியாகவும் மரியாதையுடனும் பேசுங்கள்."
  },
  {
    date: "12-15",
    title: "வார்த்தைகளைவிடச் செயல்களே முக்கியம்",
    readings: "மத்தேயு 21:28–32",
    reflection: "இயேசு இரண்டு மகன்களைப் பற்றிய உவமையைக் கூறுகிறார். அவர்களில் ஒருவர் ஆரம்பத்தில் தந்தையின் வேண்டுகோளை மறுத்தாலும், பின்னர் மனம் மாறி தந்தை கூறியபடி வேலைக்குச் செல்கிறார். மற்றொருவர் செல்வதாக வாக்குறுதி அளித்தும், அதை நிறைவேற்றுவதில்லை.\n\nநாம் பேசுகின்ற வார்த்தைகளைவிட, உண்மையில் நாம் செய்கின்ற செயல்களே முக்கியம் என்பதை இயேசு நமக்குக் கற்பிக்கிறார். செபிப்பதாகவும், பிறருக்கு உதவுவதாகவும், மன்னிப்பதாகவும், நமது நடத்தையை மாற்றிக்கொள்வதாகவும் வாக்குறுதி அளிப்பது எளிது. ஆனால் கிறிஸ்தவ வாழ்வு நமது அன்றாடச் செயல்களின் வழியாக வெளிப்பட வேண்டும்.",
    activity: "யாரும் நினைவூட்டுவதற்கு முன்பாகவே, வீட்டில் உங்களுக்குரிய ஒரு பொறுப்பைத் தாமாக முன்வந்து நிறைவேற்றுங்கள்."
  },
  {
    date: "12-16",
    title: "இயேசுவின் செயல்களின் வழியாக அவரை அறிந்துகொள்ளுங்கள்",
    readings: "லூக்கா 7:18–23",
    reflection: "யோவான் திருமுழுக்கு, எதிர்பார்க்கப்பட்ட மெசியா இயேசுதானா என்பதை அறிந்துகொள்வதற்காகத் தமது சீடர்களை அவரிடம் அனுப்புகிறார்.\n\nஅதற்குப் பதிலளிக்கும் விதமாக, இயேசு தமது பணியின் வழியாக நிகழும் அற்புதமான செயல்களைச் சுட்டிக்காட்டுகிறார். நோயாளிகள் குணமடைகிறார்கள், பார்வையற்றவர்கள் பார்வை பெறுகிறார்கள், ஏழைகளுக்கு நற்செய்தி அறிவிக்கப்படுகிறது.\n\nஇயேசு தாம் யார் என்பதை வெறுமனே வார்த்தைகளால் விளக்கவில்லை; தமது செயல்களின் வழியாக அதை வெளிப்படுத்துகிறார். நம்மைச் சுற்றி நிகழும் நன்மையான செயல்களின் வழியாகவும் இயேசுவை நாம் அடையாளம் கண்டுகொள்ள வேண்டும். அதைவிட முக்கியமாக, நம் வழியாக மற்றவர்கள் இறைவனின் அன்பை அனுபவிக்கும் மனிதர்களாக நாம் மாற வேண்டும்.",
    activity: "நோயுற்றிருக்கும், தனிமையில் வாடும் அல்லது மனம் தளர்ந்திருக்கும் ஒருவரைச் சந்தியுங்கள் அல்லது தொலைபேசியில் தொடர்புகொண்டு அவருக்கு ஆறுதலும் ஊக்கமும் அளியுங்கள். இறைவனின் இரக்கத்தை வெளிப்படுத்தும் கருவியாக மாறுங்கள்."
  },
  {
    date: "12-17",
    title: "இறைவனின் திட்டத்தில் ஒவ்வொருவருக்கும் ஓர் இடம் உண்டு",
    readings: "மத்தேயு 1:1–17",
    reflection: "இன்றைய நற்செய்தி இயேசுவின் வம்சவரலாற்றை எடுத்துரைக்கிறது. முதலில், பல பெயர்களைக் கொண்ட இந்த நீண்ட பட்டியல் நமக்கு ஆர்வமற்றதாகத் தோன்றலாம். ஆனால், பல்வேறு பின்னணிகளையும் வாழ்க்கை அனுபவங்களையும் கொண்ட சாதாரண மனிதர்களின் தலைமுறைகளின் வழியாகவே இயேசு இவ்வுலகிற்கு வந்தார் என்பதை இது நமக்கு நினைவூட்டுகிறது.\n\nமனிதர்களின் வாழ்க்கையிலும் தலைமுறைகளிலும் ஊடாக இறைவன் தமது திட்டத்தை நிறைவேற்றுகிறார். எந்தவொரு மனிதரின் வாழ்க்கையும் அர்த்தமற்றதல்ல. இறைவனின் அருளைப் பெறுவதற்கு எவரும் தகுதியற்றவர்களாக ஒதுக்கப்படுவதில்லை.\n\nஎனவே, நமது வாழ்க்கையின் முக்கியத்துவத்தையும், இறைவனின் திட்டத்தில் நாம் ஆற்றக்கூடிய பங்களிப்பையும் ஒருபோதும் குறைத்து மதிப்பிடக்கூடாது.",
    activity: "பெரும்பாலும் கவனிக்கப்படாமல் போகும் ஒருவரின் பங்களிப்பை வெளிப்படையாகப் பாராட்டுங்கள். உதாரணமாக, துப்புரவுப் பணியாளர், பாதுகாப்பு உத்தியோகத்தர், சாரதி அல்லது அலுவலக உதவியாளர் போன்ற ஒருவரைப் பாராட்டுங்கள்."
  },
  {
    date: "12-18",
    title: "இறைவனின் திட்டத்தில் நம்பிக்கை வையுங்கள்",
    readings: "மத்தேயு 1:18–25",
    reflection: "மரியாள் கருவுற்றிருப்பதை யோசேப்பு அறிந்துகொள்கிறார். என்ன நடக்கிறது என்பதை அவரால் முழுமையாகப் புரிந்துகொள்ள முடியாவிட்டாலும், வானதூதர் வழியாக இறைவன் வழங்கிய செய்திக்குச் செவிசாய்த்து, தமக்கு ஒப்படைக்கப்பட்ட பொறுப்பை ஏற்றுக்கொள்கிறார்.\n\nயோசேப்பு நமக்கு விசுவாசம் பற்றிய ஒரு முக்கியமான பாடத்தைக் கற்றுத்தருகிறார். நமது வாழ்க்கையில் நிகழும் அனைத்தையும் நாம் எப்போதும் புரிந்துகொள்வதில்லை. சில வேளைகளில் இறைவனின் திட்டம் நாம் எதிர்பார்ப்பதிலிருந்து மாறுபட்டதாக இருக்கலாம்.\n\nநமது வாழ்க்கையின் முழுமையான பாதையை நம்மால் அறிந்துகொள்ள முடியாதபோதும், இறைவனை நம்புவதுதான் உண்மையான விசுவாசமாகும்.",
    activity: "உங்கள் மனதில் கவலையையும் நிச்சயமற்ற தன்மையையும் ஏற்படுத்தும் ஒரு சூழ்நிலையை நினைவுகூருங்கள். அதனை இறைவனிடம் செபத்தில் ஒப்படைத்து, அவர் மீது முழுமையான நம்பிக்கை வைக்க முயற்சி செய்யுங்கள்."
  },
  {
    date: "12-19",
    title: "இறைவனால் இயலாதது எதுவுமில்லை",
    readings: "லூக்கா 1:5–25",
    reflection: "இன்றைய நற்செய்தி செக்கரியாவையும் எலிசபெத்தையும் பற்றிக் கூறுகிறது. அவர்கள் நீண்ட காலமாக ஒரு குழந்தைக்காகக் காத்திருந்தார்கள். அவர்களுடைய சூழ்நிலையில் அது இனி சாத்தியமற்ற ஒன்று என்று தோன்றியது. இருப்பினும், இறைவன் அவர்களை மறந்துவிடவில்லை.\n\nஆண்டவருக்கு வழியை ஆயத்தப்படுத்த வரவிருக்கும் யோவான் திருமுழுக்கின் பிறப்பை வானதூதர் அறிவிக்கிறார்.\n\nஇறைவனின் திட்டங்கள் அவருடைய நேரத்திலேயே நிறைவேறுகின்றன என்பதை இது நமக்கு நினைவூட்டுகிறது. நமது செபங்களுக்குப் பதில் இன்னும் கிடைக்கவில்லை என்பதற்காக நாம் ஒருபோதும் நம்பிக்கையை இழக்கக்கூடாது. செக்கரியாவையும் எலிசபெத்தையும் போல, நாமும் இறைவனின் வாக்குறுதிகளில் நம்பிக்கை வைத்து, விசுவாசத்தில் நிலைத்திருக்க அழைக்கப்படுகிறோம்.",
    activity: "கடினமான சூழ்நிலையை எதிர்கொள்ளும் ஒரு குடும்பத்தையோ தனிநபரையோ அடையாளம் காணுங்கள். அவர்களுக்குத் தேவையான மளிகைப் பொருட்களை வழங்குதல், போக்குவரத்து வசதி ஏற்படுத்துதல் அல்லது அத்தியாவசியமான ஒரு பணியில் உதவுதல் போன்ற குறிப்பிட்ட உதவியைச் செய்ய முன்வாருங்கள்."
  }
];

// ---- Builds the full season (29 Nov – 25 Dec). No need to edit below. ----
function buildDays() {
  const byDate = {}, siByDate = {}, taByDate = {};
  ENGLISH.forEach(e => { byDate[e.date] = e; });
  SINHALA.forEach(e => { siByDate[e.date] = e; });
  TAMIL.forEach(e => { taByDate[e.date] = e; });
  const pack = e => e ? {
    title: e.title, feast: e.feast || "", readings: e.readings || "",
    reflection: e.reflection, actTitle: e.actTitle || "", activity: e.activity
  } : null;
  const days = [];
  const start = new Date(2026, 10, 29), end = new Date(2026, 11, 25);
  for (let d = new Date(start), i = 1; d <= end; d.setDate(d.getDate() + 1), i++) {
    const date = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const e = byDate[date];
    const en = pack(e);
    // Sinhala and Tamil fall back to English for any day not translated yet.
    const si = pack(siByDate[date]) || en;
    const ta = pack(taByDate[date]) || en;
    days.push({ day: i, date, img: (e && e.img) || "", en, si, ta });
  }
  return days;
}

window.ADVENT_CONTENT = { days: buildDays() };
