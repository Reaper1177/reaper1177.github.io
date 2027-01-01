'use strict';
(window.opening?.arrive||((run)=>run()))(()=>{
const content={"book":{"roles":[{"id":"kanz","prop":"Computer","model":true,"cut":["Kanz"],"label":"Kanz","sign":"Kanz","caption":"AI engineering intern","title":"AI Engineer & Full-Stack Developer Intern","company":"Kanz","where":"Kanz (Kenz and Jobs for Humanity), Riyadh, remote","year":"2025","period":"May – Aug 2025","tools":"LangChain, AutoGen, n8n","hook":"An accepted offer isn’t a start date. I built checks for mistakes like that in AI-written hiring posts.","button":"See the validation example","headline":"Checking hiring posts before they went out","own":"I built a multi-agent system that turned activity on a hiring platform into posts for its website, LinkedIn and X.","decision":"I added a validation step before posts were scheduled. It checked the facts, the consistency of the story and the quality of the writing.","lines":[["Agents","I built agents that collected platform statistics, spotted hiring trends, wrote stories, generated images and scheduled the posts."],["Integration","I connected the stories and images to the website’s front end and CMS, working with the engineering and marketing teams."]],"proof":{"software":"Checks claims in AI-written hiring posts"},"case":{"show":"The numbers match. The claim doesn’t.","label":"I wrote this example. It’s the kind of claim the step was built to catch.","covers":["Agents"],"flow":{"head":"Where the check sat","steps":[["Collect","Agents gathered platform statistics and spotted hiring trends."],["Write","Agents wrote the stories and generated the images."],["Validate","Facts, consistency and quality."],["Schedule","Each post was scheduled for its channel."]],"key":"Validate"},"note":"The tool belongs to Kanz and isn’t public.","detail":{"title":"One update, written for three channels","drafts":["15 interviews across 3 cities today.","Fifteen interviews were scheduled today across Riyadh, Jeddah, and Dubai via Kanz. Opportunities are popping up everywhere!","A total of 15 interviews were scheduled today across Riyadh, Jeddah, and Dubai through Kanz. Opportunities are popping up everywhere – the hiring momentum isn’t limited to one city!"],"note":"Samples from my internship templates, quoted as they were. The website line is shortened: the 15 interviews were scheduled that day, as the other two posts say."}},"look":{"button":"See the validation example","title":"The numbers match. The claim doesn’t.","rows":[["Hiring record","1 candidate accepted an offer"],["Example draft","“1 candidate started a new job today.”"],["Unsupported","Accepting an offer isn’t starting the job."]],"key":"Unsupported","note":"I wrote this example. It’s the kind of claim the validation step was built to catch before a post was scheduled."},"says":"Three phones: a hiring record, a draft with one claim marked, and a post","film":"#5f8dff","copy":"I built a multi-agent system that turned activity on a hiring platform into posts for its website, LinkedIn and X."},{"id":"naghris","prop":"Course books","model":true,"cut":["Naghris"],"label":"Naghris","sign":"Naghris","caption":"Full-stack developer","title":"Full-Stack Website Developer","company":"Naghris","where":"Naghris, Jeddah, remote","year":"2024–25","period":"Nov 2024 – Feb 2025","tools":"Firebase, Tailwind CSS","hook":"Contributors added the lessons. Students found them by exam and subject.","button":"Follow one lesson","headline":"A study site its contributors could update themselves","own":"I built a study site for Saudi high school students preparing for Qiyas, the SAT and TOEFL.","decision":"I kept the lessons in Firebase, so a contributor could sign in, add one, and have it appear on the course page without a code change.","lines":[["Backend","I set up the hosting, user accounts and course database in Firebase."],["Course pages","I built responsive course pages in Tailwind CSS and improved the navigation with the content creators."]],"proof":{"software":"Lets contributors publish their own lessons"},"case":{"show":"One lesson, from contributor to student","label":"Illustration with a sample lesson. The original site is offline.","turn":{"head":"My part and theirs","text":["I wrote the software. The course creators wrote the lessons.","Qiyas is the name for Saudi Arabia’s university entrance tests."]}},"look":{"button":"Follow one lesson","title":"One lesson, from contributor to student","rows":[["Contributor","Signs in and adds “Linear equations”"],["Firebase","Files it under SAT, Math"],["Course page","Lists it with the other Math lessons"],["Student","Opens it on a laptop or a phone"]],"key":"Course page","note":"A sample lesson. The original site is offline, and the course creators wrote the material."},"says":"Three books: Qiyas, SAT and TOEFL","film":"#ffc83a","copy":"I built a study site for Saudi high school students preparing for Qiyas, the SAT and TOEFL."},{"id":"kaust","prop":"Lab boards","model":true,"cut":["KAUST"],"label":"KAUST SANDS Lab","sign":"KAUST","caption":"Edge ML research","title":"Research Intern","company":"KAUST SANDS Lab","where":"KAUST SANDS Lab, Saudi Arabia","year":"2023","period":"Jul – Aug 2023","tools":"Python, Bash, Linux, Flower, FedML","hook":"I compared two federated learning frameworks on small, low-power boards.","button":"See how I set it up","headline":"Running the same experiment across edge devices","own":"I tested federated learning, where many devices train one model together, on LattePanda and Orange Pi boards.","decision":"I wrote a Bash script that deployed the code, started training and collected the results across devices.","lines":[["Device limits","I looked at which devices could run the training and at the limits of low-power hardware."],["Research paper","I wrote up the framework trade-offs and deployment recommendations. The paper is unpublished."]],"proof":{"software":"One script to deploy, train and collect","hardware":"Tested LattePanda and Orange Pi boards"},"case":{"show":"Keeping the runs comparable","label":"The method, without the results.","parts":[["Varied","The boards, and the framework: Flower or FedML"],["Kept the same","Ubuntu on every board, and the training experiment itself"],["Left to the script","Deploying, starting each run and collecting the results"],["Recorded","Training time, processor use, communication overhead and scaling"]],"key":"Left to the script","turn":{"head":"Why a script","text":["Setting up each board by hand leaves room for small differences between runs. With a script, every board gets the same steps in the same order."]},"note":"Flower and FedML are two frameworks for running federated learning.","detail":{"title":"How federated averaging works","note":"Each device trains on its own data and sends back an update to the model. The data stays put, but that alone doesn’t guarantee privacy."}},"look":{"button":"See how I set it up","title":"Keeping the runs comparable","rows":[["Varied","The boards, and the framework: Flower or FedML"],["Kept the same","Ubuntu on every board, and the training experiment itself"],["Left to the script","Deploying, starting each run and collecting the results"],["Recorded","Training time, processor use, communication overhead and scaling"]],"key":"Left to the script","note":"The method, without the results. The paper is unpublished."},"says":"A small computer board with a heatsink","film":"#3fd98a","copy":"I tested federated learning, where many devices train one model together, on LattePanda and Orange Pi boards."},{"id":"ucla","prop":"Campus bag","model":true,"cut":["SASA","at UCLA"],"label":"SASA at UCLA","sign":"SASA","caption":"UCLA events","title":"Event Manager","company":"Saudi Arabian Student Association at UCLA","where":"Saudi Arabian Student Association, UCLA","year":"since 2026","period":"Aug 2026 – present","hook":"What we play, what we buy and who helps run it, all settled before the day.","button":"See how I plan one","headline":"Planning the games, budgets and volunteers","own":"I plan quarterly cultural, social and sports events for UCLA’s Saudi Arabian Student Association.","decision":"For team sports I set the scoring rules, choose the equipment and plan how players move between games.","lines":[["Budgets and volunteers","I oversee the purchasing and coordinate the volunteers for all of our events."],["Working together","I work with other student leaders to make the activities accessible."]],"proof":{"leadership":"Sets the format, supplies and volunteers for each event"},"case":{"show":"Three things to settle first","label":"An imagined hall. Every event gets its own plan.","plan":[["Format","Which games to run, for how long, and how they’re scored."],["Supplies","What to buy, how much of it, and what it costs."],["People","Where volunteers stand, and what each one looks after."]],"turn":{"head":"What size changes","text":["A small group can share one game and one set of equipment. A large one needs several games running at once, with volunteers at each."]}},"says":"A referee’s whistle on a red cord","film":"#ff5b4d","copy":"I plan quarterly cultural, social and sports events for UCLA’s Saudi Arabian Student Association."},{"id":"quantum","prop":"Drawing board","model":true,"cut":["Quantum","Labs"],"label":"Quantum Labs","sign":"Quantum Labs","caption":"3D printing","title":"Vice President","company":"Quantum Labs, Dar Al Fikr","where":"School 3D printing group, Dar Al Fikr, Jeddah","year":"2023–24","period":"Sep 2023 – May 2024","tools":"SolidWorks, Onshape, 3D printing","hook":"At our school 3D printing group, a part had to print well and then hold up.","button":"See the two questions","headline":"Will it print? Will it hold?","own":"I helped run a school 3D printing group that made custom parts for clients.","decision":"I revised client CAD files in SolidWorks and Onshape, then checked the finished prints before delivery.","lines":[["Orders","I coordinated production to each client’s specifications, from design to delivery."]],"proof":{"hardware":"Revised parts so they’d print well and hold up","leadership":"Coordinated orders from design to delivery"},"case":{"show":"Two questions for every part","label":"My own illustration, not a client’s part","turn":{"head":"Right on screen, wrong in the printer","text":["An overhang can sag while it prints, and a thin corner can snap in use. I revised files with both in mind."]},"note":"Making the parts was a group effort.","fixes":[["First idea","The arm has nothing under it.","All the load lands on one corner."],["Revised","The slope reduces the unsupported span.","The brace is meant to share the load. It costs some extra plastic."]]},"says":"A 3D-printed vase, its layers showing","film":"#a583ff","copy":"I helped run a school 3D printing group that made custom parts for clients."},{"id":"first","prop":"Team robot","model":true,"cut":["First","Robotics"],"label":"FIRST Robotics","sign":"FIRST Robotics","caption":"Team leader","title":"Team Leader","company":"FIRST Robotics, Dar Al Fikr","where":"Dar Al Fikr Schools, Saudi Arabia","year":"2021–24","period":"Sep 2021 – May 2024","hook":"Three national finals, with robots I designed.","button":"See the robot and the result","headline":"Designing the robots and leading the teams","own":"I designed our robots and their attachments, and oversaw the programming.","decision":"I split the work between mechanical, software and design groups whose parts had to fit together.","result":["Result","My teams reached three national finals and qualified for an international competition in Morocco."],"lines":[["Teaching","I mentored younger members and organized their training, so the team could carry on after us."],["Presenting","I explained our engineering decisions to competition judges and industry mentors."]],"proof":{"hardware":"Designed the robots and their attachments","leadership":"Split the work between three groups"},"case":{"show":"We reached three national finals and qualified for an international competition in Morocco.","label":"The robot is an illustration, not the one we competed with."},"says":"A small competition robot with a lift and a claw","film":"#ff6fae","copy":"I designed our robots and their attachments, and oversaw the programming."}],"projects":[{"id":"rook","prop":"Chess board","cut":["Did that","rook move?"],"label":"Chess engine","sign":"Chess engine","caption":"Written in C","title":"Written in C","tools":"C","status":"In progress","headline":"Did that rook move?","hook":"White can’t castle once the rook has moved, even if it goes back. My engine has to remember.","button":"See the three boards","own":"Two identical board layouts can have different legal moves. My C engine stores four castling rights separately from the pieces.","decision":"For each move I check the square it leaves and the square it lands on. Most squares remove no rights. Moving the rook from h1 or capturing it there clears White’s kingside right.","stage":"It checks whether a move is legal, castling included. The rules come first, and choosing moves comes after.","drawing":"Simplified boards. Other moves in between are left out.","story":[["A right isn’t permission","Keeping the right doesn’t mean White can castle on this move. The engine also checks that the squares between are empty and that the king isn’t in check, passing through it or landing in it."]],"aside":"How the engine forgets a right","code":"pos->castling_rights &=\n    ~(rights_lost[from] |\n      rights_lost[to]);","film":"#d9b17c","steps":[["Start","Kept"],["Rook to h2","Lost"],["Back to h1","Still lost, though the board looks the same"]],"board":"White’s kingside castling right","evidence":{"title":"Same board, two answers","intro":"Both of these games are legal. They end with the same pieces on the same squares and White to move. The answers come from the engine.","games":[{"id":"home","moves":"1. e4 e5 2. Nf3 Nf6 3. Bb5 Be7 4. Bd3 Nc6 5. Be2 d6","uci":"e2e4 e7e5 g1f3 g8f6 f1b5 f8e7 b5d3 b8c6 d3e2 d7d6","how":"The rook never moved","answer":"Castling is legal"},{"id":"moved","moves":"1. e4 e5 2. Nf3 Nf6 3. Be2 Be7 4. Rg1 Nc6 5. Rh1 d6","uci":"e2e4 e7e5 g1f3 g8f6 f1e2 f8e7 h1g1 b8c6 g1h1 d7d6","how":"The rook went to g1 and back","answer":"Castling isn’t legal"},{"id":"taken","moves":"1. g4 b6 2. Nh3 Bb7 3. e3 Bxh1","uci":"g2g4 b7b6 g1h3 c8b7 e2e3 b7h1","how":"A third game: the rook is captured on h1","answer":"White’s kingside right goes. The other three stay."}]},"copy":"Two identical board layouts can have different legal moves. My C engine stores four castling rights separately from the pieces."}],"about":[{"id":"fridge","label":"To do","prop":"Fridge door","copy":"What I’m working on when I’m not cooking.","cut":["To do"],"todo":[{"text":"Chess engine: keep track of a rook that moved","done":true,"link":"read-rook"},{"text":"Chess engine: finish the castling rules","done":true,"link":"read-rook"},{"text":"Chess engine: list every legal move","link":"read-rook"},{"text":"Get better at drawing floor plans in CAD","link":"read-plans"},{"text":"Practice writing 人 and 口"}]},{"id":"cooking","label":"Cooking for a crowd","prop":"Mixing bowl","copy":"I got serious about baking with cream puffs, and I’ve been feeding people ever since.","story":["Cooking for a crowd is mostly timing. For a family dinner or a Thanksgiving menu, I scale the recipes, write the grocery list and work out what needs the oven and what can wait."],"model":true,"cut":["Cooking","for a","crowd"],"heading":"Getting every dish ready at once"},{"id":"climbing","label":"Bouldering","prop":"Joshua Tree print","copy":"My first bouldering trip was to Joshua Tree, and I’ve kept climbing since.","story":["When a move isn’t working, pulling harder rarely helps. I change where my feet are, shift my balance or try the holds in a different order until it does."],"model":true,"cut":["Bouldering"],"heading":"Working out a climb"},{"id":"plans","label":"Designing houses","prop":"Notebook","copy":"By the time I draw a house, I’ve usually walked through all of it in my head.","story":["I start with that, and with how you’d move between them. The walls come later.","I design houses for fun, in Minecraft and in CAD. I’ve used CAD for robots and 3D-printed parts, and I draw floor plans with it too."],"model":true,"cut":["Designing","houses"],"heading":"Which rooms belong together?"},{"id":"animation","label":"Animation","prop":"Little TV","copy":"This miniature house is inspired by Al-Balad in Jeddah. I wanted each window to feel like a frame from an animated film.","story":["Many of the objects lead to my work. The computer in the study opens the project about checking hiring posts, and the board in the workshop is set up with the rook my chess engine has to remember.","Avatar: The Last Airbender and Gravity Falls are the two shows I connect with most."],"model":true,"cut":["Animation"],"heading":"Why this site is a miniature house"}],"contact":[{"id":"email","label":"Email","prop":"Letters"},{"id":"phone","label":"Phone","prop":"Rotary phone"},{"id":"linkedin","label":"LinkedIn","prop":"Address book"},{"id":"resume","label":"Résumé","prop":"Folder"}]},"rooms":{"roles":"Experience","projects":"Projects","about":"About me","contact":"Contact"},"cameras":{"garden":{"f":1,"a":2.5,"yaw":0.22689280275926285,"pivots":{"swift0":[0.028745999559760094,0.0955279991030693,-0.034088000655174255],"swift1":[-0.10756099969148636,0.08783499896526337,-0.02502099983394146],"swift2":[-0.09743700176477432,0.08774899691343307,-0.02544800005853176],"west":[-0.06139799952507019,-0.07196000218391418,-0.03936599940061569],"east":[0.02917799912393093,-0.03763300180435181,-0.04063799977302551]},"glass":{"roles":[0.078109,-0.00035,-0.002318,0,-0.055655,0.008411],"projects":[0.08559,-0.000384,-0.00254,0,-0.048846,0.007382],"contact":[0.070627,-0.000317,-0.002096,0,-0.050031,0.007561],"about":[0.078408,-0.000352,-0.002327,0,-0.048846,0.007382],"door":[0.044291,-0.000199,-0.001314,0,-0.071049,0.010738]},"points":{"roles":[0.416779,0.482898,0.955076,0.081582,0.145837],"projects":[0.408161,0.750056,0.994788,0.085806,0.120902],"contact":[0.577677,0.512381,0.966334,0.073257,0.129339],"about":[0.599256,0.765437,0.974532,0.080695,0.123299],"door":[0.501903,0.777731,0.978197,0.045283,0.178539]},"crop":[0.366269,0.249165,0.193704,0.56909]},"roles":{"f":0.7777777777777778,"a":1.5,"yaw":0.12217304763960307,"pivots":{"first":[0.208207,-0.448152,0.112244]},"points":{"ucla":[0.200121,0.722001,1.320289,0.111997,0.212769],"kanz":[0.585369,0.486969,1.377057,0.174377,0.283097],"naghris":[0.216109,0.511044,1.602748,0.08186,0.091697],"quantum":[0.614914,0.191782,1.466202,0.232518,0.250865],"kaust":[0.853961,0.610632,1.305494,0.164935,0.157846],"first":[0.64638,0.873666,1.115021,0.152336,0.303096]},"crop":[0.531392,0,0.235912,0.311786]},"projects":{"f":0.7777777777777778,"a":1.5,"yaw":0.12217304763960307,"pivots":{"bench":[-0.163772,-0.282119,-0.002689]},"points":{"rook":[0.532316,0.494633,1.142945,0.300303,0.188923]},"crop":[0.2813,0,0.17614,0.340518]},"about":{"f":0.7777777777777778,"a":1.5,"yaw":0.12217304763960307,"pivots":{"cooking":[0.090455,0.072508,0.52834]},"points":{"fridge":[0.1657,0.542464,1.198917,0.261282,0.661425],"cooking":[0.517337,0.432143,1.532601,0.123043,0.176963],"climbing":[0.636676,0.18608,1.673934,0.106659,0.21309],"plans":[0.808497,0.654979,1.190707,0.165447,0.068589],"animation":[0.695095,0.362922,1.691827,0.106777,0.191635]},"crop":[0.454996,0.524889,0.182446,0.157684]},"contact":{"f":0.7777777777777778,"a":1.5,"yaw":0.12217304763960307,"pivots":{"phone":[-0.256125,0.001401,0.400559],"mail":[0.333345,0.53702,0.291651]},"points":{"email":[0.238522,0.572979,1.272564,0.125331,0.106184],"phone":[0.355358,0.502398,1.374408,0.131443,0.139303],"linkedin":[0.469062,0.468711,1.512175,0.078874,0.103953],"resume":[0.48868,0.533019,1.432769,0.092118,0.052336]},"crop":[0.237944,0.397148,0.644553,0.602852]},"roles-phone":{"f":0.7777777777777778,"a":0.54,"yaw":0.12217304763960307,"pivots":{"first":[0.208207,-0.322663,0.153877]},"points":{"ucla":[0.204112,0.527298,1.343227,0.114527,0.074251],"kanz":[0.586618,0.442888,1.374775,0.176868,0.103759],"naghris":[0.214781,0.452381,1.592552,0.081545,0.033432],"quantum":[0.621298,0.331355,1.407011,0.24543,0.097941],"kaust":[0.852459,0.488162,1.311374,0.166339,0.056365],"first":[0.643077,0.579025,1.153974,0.151196,0.10256]},"crop":[0.525644,0.338017,0.238804,0.164295]},"projects-phone":{"f":0.7777777777777778,"a":0.75,"yaw":0.12217304763960307,"pivots":{"bench":[-0.163772,-0.282119,-0.002689]},"points":{"rook":[0.532316,0.497317,1.142945,0.300303,0.094461]},"crop":[0.2813,0.232849,0.17614,0.202411]},"about-phone":{"f":0.7777777777777778,"a":0.624,"yaw":0.12217304763960307,"pivots":{"cooking":[0.090455,0.072508,0.52834]},"points":{"fridge":[0.1657,0.517665,1.198917,0.261282,0.275153],"cooking":[0.517337,0.471771,1.532601,0.123043,0.073617],"climbing":[0.636676,0.369409,1.673934,0.106659,0.088646],"plans":[0.808497,0.564471,1.190707,0.165447,0.028533],"animation":[0.695095,0.442976,1.691827,0.106777,0.07972]},"crop":[0.454996,0.492834,0.182446,0.100636]},"contact-phone":{"f":0.7777777777777778,"a":0.75,"yaw":0.12217304763960307,"pivots":{"phone":[-0.256125,0.001401,0.400559],"mail":[0.333345,0.53702,0.291651]},"points":{"email":[0.238522,0.536489,1.272564,0.125331,0.053092],"phone":[0.355358,0.501199,1.374408,0.131443,0.069652],"linkedin":[0.469062,0.484356,1.512175,0.078874,0.051976],"resume":[0.48868,0.516509,1.432769,0.092118,0.026168]},"crop":[0.237944,0.433574,0.644553,0.364399]},"roles-wide":{"f":0.3733333333333333,"a":3.125,"yaw":0.12217304763960307,"pivots":{"first":[0.208207,-0.448152,0.112244]},"points":{"ucla":[0.356058,0.722001,1.320289,0.053759,0.212769],"kanz":[0.540977,0.486969,1.377057,0.083701,0.283097],"naghris":[0.363732,0.511044,1.602748,0.039293,0.091697],"quantum":[0.555159,0.191782,1.466202,0.111608,0.250865],"kaust":[0.669901,0.610632,1.305494,0.079169,0.157846],"first":[0.570262,0.873666,1.115021,0.073121,0.303096]},"crop":[0.51506816,0,0.11323776,0.311786],"atlas":"roles"},"projects-wide":{"f":0.3733333333333333,"a":3.125,"yaw":0.12217304763960307,"pivots":{"bench":[-0.163772,-0.282119,-0.002689]},"points":{"rook":[0.515512,0.494633,1.142945,0.144146,0.188923]},"crop":[0.395024,0,0.08454719999999999,0.340518],"atlas":"projects"},"about-wide":{"f":0.3733333333333333,"a":3.125,"yaw":0.12217304763960307,"pivots":{"cooking":[0.090455,0.072508,0.52834]},"points":{"fridge":[0.339536,0.542464,1.198917,0.125416,0.661425],"cooking":[0.508322,0.432143,1.532601,0.059061,0.176963],"climbing":[0.565604,0.18608,1.673934,0.051196,0.21309],"plans":[0.648078,0.654979,1.190707,0.079414,0.068589],"animation":[0.593646,0.362922,1.691827,0.051253,0.191635]},"crop":[0.47839808,0.524889,0.08757408,0.157684],"atlas":"about"},"contact-wide":{"f":0.3733333333333333,"a":3.125,"yaw":0.12217304763960307,"pivots":{"phone":[-0.256125,0.001401,0.400559],"mail":[0.333345,0.53702,0.291651]},"points":{"email":[0.37449,0.572979,1.272564,0.060159,0.106184],"phone":[0.430572,0.502398,1.374408,0.063093,0.139303],"linkedin":[0.48515,0.468711,1.512175,0.03786,0.103953],"resume":[0.494566,0.533019,1.432769,0.044216,0.052336]},"crop":[0.37421312,0.397148,0.30938544,0.602852],"atlas":"contact"},"garden-wide":{"f":0.6578947368421053,"a":3.8,"yaw":0.22689280275926285,"pivots":{"swift0":[0.028745999559760094,0.0955279991030693,-0.034088000655174255],"swift1":[-0.10756099969148636,0.08783499896526337,-0.02502099983394146],"swift2":[-0.09743700176477432,0.08774899691343307,-0.02544800005853176],"west":[-0.06139799952507019,-0.07196000218391418,-0.03936599940061569],"east":[0.02917799912393093,-0.03763300180435181,-0.04063799977302551]},"glass":{"roles":[0.078109,-0.00035,-0.002318,0,-0.055655,0.008411],"projects":[0.08559,-0.000384,-0.00254,0,-0.048846,0.007382],"contact":[0.070627,-0.000317,-0.002096,0,-0.050031,0.007561],"about":[0.078408,-0.000352,-0.002327,0,-0.048846,0.007382],"door":[0.044291,-0.000199,-0.001314,0,-0.071049,0.010738]},"points":{"roles":[0.445249,0.482898,0.955076,0.053673,0.145837],"projects":[0.43958,0.750056,0.994788,0.056451,0.120902],"contact":[0.551103,0.512381,0.966334,0.048195,0.129339],"about":[0.5653,0.765437,0.974532,0.053089,0.123299],"door":[0.501252,0.777731,0.978197,0.029791,0.178539]},"crop":[0.41201907894736844,0.249165,0.12743684210526315,0.56909],"atlas":"garden"}},"contacts":{"email":["rasheedalhaddad@ucla.edu","mailto:rasheedalhaddad@ucla.edu","Write an email"],"phone":["+1 (215) 252-2442","tel:+12152522442","Call me"],"linkedin":["Rasheed Alhaddad","https://www.linkedin.com/in/rasheed-alhaddad/","Open LinkedIn"],"resume":["Résumé, one page","resume.html","Open PDF"]},"card":"assets/Rasheed-Alhaddad.vcf","pdf":"assets/Rasheed-Alhaddad-Resume.pdf","prints":{"columns":5,"rows":4,"slots":{"kanz":[0,0],"naghris":[1,0],"kaust":[2,0],"ucla":[3,0],"quantum":[4,0],"first":[0,1],"fridge":[1,1],"cooking":[2,1],"climbing":[3,1],"plans":[4,1],"animation":[0,2],"email":[1,2],"phone":[2,2],"linkedin":[3,2],"resume":[4,2],"garden":[0,3]}},"paperPlane":"<svg xmlns=\"http://www.w3.org/2000/svg\" class=\"flight\" viewBox=\"0 0 116 54\" aria-hidden=\"true\">\n    <path d=\"M-22 21C13 15 33 58 47 43C60 30 31 24 38 40Q47 55 77 26\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.4\" stroke-dasharray=\"3.5 5\" stroke-linecap=\"round\"/>\n    <g class=\"origami\"><path fill=\"#e94b28\" d=\"M67 15 115 3 89 42 83 24Z\"/>\n    <path fill=\"#802512\" d=\"m83 24 32-21-25 26-8 8Z\"/><path fill=\"#f57539\" d=\"m87 25 28-22-15 37Z\"/><path fill=\"#b03618\" d=\"m82 37 5-12 5 6Z\"/></g>\n  </svg>","fine":["about-1","about-wide-1","about-wide0","about-wide1","about0","about1","contact-1","contact-wide-1","contact-wide0","contact-wide1","contact0","contact1","garden-1","garden-wide-1","garden-wide0","garden-wide1","garden0","garden1","projects-1","projects-wide-1","projects-wide0","projects-wide1","projects0","projects1","roles-1","roles-wide-1","roles-wide0","roles-wide1","roles0","roles1","scenery"],"avif":["garden-actors0","garden-actors2","garden0","garden-1","garden1","garden-small","roles-actors0","roles-actors2","roles0","roles-1","roles1","roles-small","projects-actors0","projects-actors2","projects0","projects-1","projects1","projects-small","about-actors0","about-actors2","about0","about-1","about1","about-small","contact-actors0","contact-actors2","contact0","contact-1","contact1","contact-small","roles-phone-actors0","roles-phone-actors2","roles-phone0","roles-phone-1","roles-phone1","roles-phone-small","projects-phone-actors0","projects-phone-actors2","projects-phone0","projects-phone-1","projects-phone1","projects-phone-small","about-phone-actors0","about-phone-actors2","about-phone0","about-phone-1","about-phone1","about-phone-small","contact-phone-actors0","contact-phone-actors2","contact-phone0","contact-phone-1","contact-phone1","contact-phone-small","roles-wide0","roles-wide-1","roles-wide1","roles-wide-small","projects-wide0","projects-wide-1","projects-wide1","projects-wide-small","about-wide0","about-wide-1","about-wide1","about-wide-small","contact-wide0","contact-wide-1","contact-wide1","contact-wide-small","garden-wide0","garden-wide-1","garden-wide1","garden-wide-small","portrait","scenery","about-1-hd","about-wide-1-hd","about-wide0-hd","about-wide1-hd","about0-hd","about1-hd","contact-1-hd","contact-wide-1-hd","contact-wide0-hd","contact-wide1-hd","contact0-hd","contact1-hd","garden-1-hd","garden-wide-1-hd","garden-wide0-hd","garden-wide1-hd","garden0-hd","garden1-hd","projects-1-hd","projects-wide-1-hd","projects-wide0-hd","projects-wide1-hd","projects0-hd","projects1-hd","roles-1-hd","roles-wide-1-hd","roles-wide0-hd","roles-wide1-hd","roles0-hd","roles1-hd"],"who":"Computer science student at UCLA.","builds":"I build AI and web tools.","groups":[{"name":"Engineering experience","kind":"Work experience","roles":["kanz","naghris","kaust"]},{"name":"Leadership","kind":"Leadership","roles":["ucla","quantum","first"]}],"kit":[{"use":"AI workflows","tools":["LangChain","AutoGen","n8n"],"from":"kanz"},{"use":"Web","tools":["Firebase","Tailwind CSS"],"from":"naghris"},{"use":"Experiments","tools":["Python","Bash","Linux"],"from":"kaust"},{"use":"Languages","tools":["C","C++"],"from":"rook","says":"C in the chess engine"},{"use":"CAD","tools":["SolidWorks","Onshape"],"from":"quantum"}],"twins":{"garden":"","roles":"experience","projects":"projects","about":"about","fridge":"about","contact":"contact","email":"contact","phone":"contact","linkedin":"contact","resume":"contact","kanz":"kanz","read-kanz":"kanz/more","naghris":"naghris","read-naghris":"naghris/more","kaust":"kaust","read-kaust":"kaust/more","ucla":"ucla","read-ucla":"ucla","quantum":"quantum","read-quantum":"quantum","first":"first","read-first":"first","rook":"rook","read-rook":"rook/more","read-cooking":"about","read-climbing":"about","read-plans":"about","read-animation":"about"},"engine":{"home":{"turn":"white","rights":15,"castle":true,"passant":-1,"board":"r.bqk..rppp.bppp..np.n......p.......P........N..PPPPBPPPRNBQK..R"},"moved":{"turn":"white","rights":14,"castle":false,"passant":-1,"board":"r.bqk..rppp.bppp..np.n......p.......P........N..PPPPBPPPRNBQK..R"},"taken":{"turn":"white","rights":14,"castle":false,"passant":-1,"board":"rn.qkbnrp.pppppp.p....................P.....P..NPPPP.P.PRNBQKB.b"}},"tints":{"garden":"UklGRqoAAABXRUJQVlA4IJ4AAACwBACdASocAAsAPsFQoUqnpKMhsAgA8BgJYwCdIMF6gGeAOPgeyYxu+6xdhrXoAPy08Bik70TTpq0t9i78afT9vLVp8mqIh1NmtSjrimzfi8xYQx/DVzC6twOYD4bn2I4MaVqyuNauxC9Z1AFcaG66QjbuYZo6vttBBX0IuTlwdRtGuVnL6pHKAYlXK90+hhXn4CN1VBxEkXJHZoQAAA==","garden-wide":"UklGRowAAABXRUJQVlA4IIAAAABQBACdASocAAcAPsFOokqnpCMhsAgA8BgJYwC7G1/tv8B42UaQqTzRXX+AAPhj6Tia+rGzMt7vH00UNvEdlviYAU1icvSlUCZ6UbTgnG78yN4EVqpng86ocH3Ud9imi9ZnUMZ1qZH2x2cvknhyUI1g2WdQXwb7ZlZlqT3R9sQAAA==","garden-phone":"UklGRrYAAABXRUJQVlA4IKoAAAAQBQCdASocABwAPsFQokqnpKMhsBgMAPAYCUAVgAId/NVVlCxJwDiAhtVkX6pslPgAAP7eTHPPT0xkpLnQcMvXW22O3lgkIKfClZSXR0/ZDNPTqpySnHYXg8on556eJdaRf+deqts1GTGQLamKfSlxW/KB7KYlXA3JmDwju7A2cX886MurXgUon5JCJoaAuuKQzu4MsgIJQsDZ1gvYyd5Oc08X5Xw2W7QAAA==","roles":"UklGRgoBAABXRUJQVlA4IP4AAABQBgCdASocABMAPsFOokyno6MiMBgIAPAYCWgAnTLiJbJsy7nWGheXx+hkRWESaiknBtV51trSCQyDkAD+g5UoNwAf6RjU4twa15uLo5tbbyk13Yy+1+SLg1i23Z6UWR9QNAPmMcm6Ld+2vBNS2brYO8n2EdBLJEk4Ruk5OcSjIXqSovEtm8/sanahQBaeIMThSeg10E3q9SsNnHTKltk+eykkikO+Stwu4is5QNJ7aQfb8+LwkoniWVjV78bvwFNe8i+KeB5jAqd31hsYEqoyb+xQV8KP7/jztCxA++ZmVl47LqvAjyOWDbjyX2uoG8UkZbhL1pmqVjaCSoAAAA==","roles-wide":"UklGRpIAAABXRUJQVlA4IIYAAAAQBACdASocAAkAPsFOoUqnpCMhsAgA8BgJZACdMoRwAB0qlOpHqzvRwAD3sDQEszXByPCkaRa19j/Q5sQGhTQCNo1YtrArT3xNQorFcyEvFENEc/P7jTfTt3jrTyZN1LJY5Opg9XU/LjgYdhYrM1EFgGhKJ5FhKTQBXLO4fBAiHSzOkgAAAA==","roles-phone":"UklGRnYBAABXRUJQVlA4IGoBAACQBwCdASocADQAPsFWoEwnpKMiLBVcyPAYCWIAtvvCvuHR2Rc3GPgRQkGhgY3YBAUUrC4Kfm7p77hcWX8Wwhq/SwaViAAA/tzrfUYLl6wz7BvKOMrgFyDalZhSUs24RggjnDg0OBww7+c+36+TqJy/i38UCpvTPFvLZaar0wwTS7mG3wMer0UMR1G3i2r4iLyORqgpY2pw3MlMVgngIl9cG5Zd7rKv1psk0m25CSdbK5us2g4opwQ9vqA+NO6n3RCZmwdlqP1obGxVXMfdQ3cRHM9q+aoPnW1Tcp0FnyWGWG+ceTOOAfpdujAZoFi/rSzNRWuNzFKGxMo3OLkETCVOjaeFEMKT6x+quJC0d8PkEqLJNR/nEpUXAL+h3qZCU4RDrJ9e4b7OhuFx8kvyTLfDiOTbErtphn8VpAZfQbbhuQW3esxXqpPvKplr6ePzrhXgl4/4CRVgsBUMg1OtRS1xIpa4kUtYpO0AAA==","projects":"UklGRuQAAABXRUJQVlA4INgAAADQBQCdASocABMAPsFUpkynpKOiKAqo8BgJZgCdMoR5adFUe3MZfIb7DjuqiKWlwBA0Mg69r5SgAPJIo0WCe+yqhuwuuOP3+leG7FRwsFExE2IG8xyCQiSwcqKsR7jkasjSg33UyhCy9Nx0gZRBefyMA0jSaD7kiXiDboyyxz3Bx942vtPCdeIZCvyVXvLK3c3gytIynU0S6ATNeNASee25K/6vH4AXsGWecIVo1jZvjb0dACQPaC2JqvXWLJX2flBnFZM0ut8/7LlGGAi2PExKtKRwd4PAwAA=","projects-wide":"UklGRpQAAABXRUJQVlA4IIgAAAAwBACdASocAAkAPsFQoUqnpKMhsAgA8BgJZACdMoRwACsfNhGiIAZeb2AA/cG2se4T/8MyAPVKMzggxiVNqCtyOA/NXWiTIKcxhi4B3adPNU+Q9fdygRv39uzZrWbJ7j/w1si4mYtBXi90LFqbPyGOXwjweQBYGcl1RkDiUYIv6iK8uRyowAAA","projects-phone":"UklGRjoBAABXRUJQVlA4IC4BAACQBgCdASocACUAPr1MoEqnJCMhtVgIAOAXiUAYVCjUGgINqdig/VAxEmIrC8dzx0cw8K044fjb1hQT1mEAAP7pKtWyyBqgTVMKJOLeQ62eF9HZ2RirZxyJXHekTAYvfE7y5h/27ka71Zu5fQb/NuRUwdked0n6NfHsfHknozIthChjlJejIus/aXWt4qobz/1rJJl+yvAxG8JLLD9ny9iYgBipn3BsD9oH9ybQX02E+hWuYCUbT5gyZYv2KW5e5GT7TfueQo5Dpxq528Xe+uU6a0PGrSAweW2UM6xXf77x9J4oQTUWNdD2lB+LB9nmevMLAIVYuko0twUemguQY2koQ4aOaDsnWg/qGzRH/iJvLtwWnFATQ54OdRRt4mh1l0MblCv9RmL5laxGgAAAAA==","about":"UklGRgABAABXRUJQVlA4IPQAAABQBQCdASocABMAPsFQoUqnpKMhsAgA8BgJYgCdMyGDE7ejPL7wTNsfUlV3xWt6WOHT+UAA9x8OV2yNb4/vHem6a66I69PRYm5ljI7YSm+XT+k7BX7AbhM2eGyppk0RRLD4LFNza2XszsvjAnjaW9Ifd4wTPF/CIr7UHOd9AdavmyVTUlID+azi9IWg8CEhNAiWZHLSxOV95pZHC1wbUoMAgjvH1GGE2nvjmMm+f/6mr9e/p9hMNojNa+UwN9DC8BdB8xqrsUPPhHnXpYyX6WC+J2BJb8cTrQpI0mG0Ph7U89yVFWBaDTL4yfoozCTMGbIkCwAA","about-wide":"UklGRoAAAABXRUJQVlA4IHQAAAAQBACdASocAAkAPsFSoUsnpKMhsAgA8BgJYgCdMoRwAB5Yiypo8W4esAD+r4nW4yefZMwXa40e4prfCQLRAgzasXjdE37vs+eQaievZREb7CTuopZvdFKjBZTrDwaaLhBvpMoe+5NQB3IqAI+393yF0oZIAA==","about-phone":"UklGRqYBAABXRUJQVlA4IJoBAADQCACdASocAC0APsFSok0npCMiKrgMAPAYCUAWI9c3oI0Y0nE4mM9rNc5w0cDkaMPW8SJddpMVwWdfk5uA/ivdNMYy3V/ZhX8xm3MbNRQAAP7OI/Blg3IpqXwy3vDV30B1JxR/WDZmJJEg9DV/ZtApD5OCHd/+N+VW+mx/0f2EUUjIEqkV+9n/C4JCAAQ+qbWLE+YLV6K8wBRqKyC/lBXUe6M34s8guINsUg+fKpHZ9JaR9WQL22ifrAptEqCiQHcTS5VWOynzHoA+E3dhgTHjuZlg5DwrDNmuX4HCPbRBu229ede5KKbFV57arUwPeruDN7+TYdvcuwu/QNcRLNeU3YsFbI6DPAsb2ZCa0oc1aSUWYTnZbBxBq5LZY0mbZDzJ0VmmhaRlQJzremlCannnvL8Z5pdauKqW5l89j5Tj3+kth8mpQEBe3JFX//T+/pDf0Y0RxFNYS/6JlzE28QcFhuqIBl0FNg070BfWf9JT6hPl/4JdO8qHbfyGNBJ1VoXFg+beJLq73zdBl0CgzNwdJ/GM3b08CwiAAA==","contact":"UklGRg4BAABXRUJQVlA4IAIBAACwBQCdASocABMAPsFWpkynpKOiKAqo8BgJYgCdMoMlsggLwEYgCYdgPHspH09MH1TzykH67IAA/drC1sM2ScMdRDfKmyr0+XAMk3MSlk1OJkhEpW10gJ0KJYkNc9ujEEEEvl7fQZYtkI1Ynm0HwZWFjJ0XmfYxO3ilZl74v0vhIApnHXnQLktX8M7xxoDfBXbazndx6+XhkslonKPm65OPTymn+07zzDiOA9QObV0MgKapWE/a8wM5nxXnFWH9YN8bCtQHPkNESG8+fzOTv+e8jgzbKfIpWSDYZA5CNg25NY5od1kDdBG0bVqnkQj0299YGikCikMzjSkmwl6PMbC9gAA=","contact-wide":"UklGRp4AAABXRUJQVlA4IJIAAAAQBACdASocAAkAPsFOoEqnpCMhsAgA8BgJagCdMoACbIK0imVVTmR6AAD+w3TgKRDWPlMPk+QzpH507Pcx1pc6hIiQYTJpDOp/lQAo9YNtqcSCDiYZoPFg1d6SgWPtLZBRqG8iF39jwnPda14aoba9bsnWmLs6hThBf0/rSafIhjDdKG/BLYcdsGZ1Ut/DxZSAAA==","contact-phone":"UklGRqoBAABXRUJQVlA4IJ4BAADwCACdASocACUAPsFSo0ynpKMiMBVYAPAYCWYAnTLwfC6y/C2s/tXTAlbze2s1xnmOhS9cZuAsoKC4U4SOwZABteJPxFTB12bENspYlFyWAAD+6+XB/xPpJ3DLzVwZFDq3WDVSqdJLLPbGCraM4mKBU+wvwBZ0T2kPd/DDKAn3bOol8suaUeF5N8RiUiIsG7ip2iiOHpV5VSCR2DHB67TiDpDjRCN7UfGKpgDFKxuMvsuMpD8iEIJqToNISU8C6lpeaNaWmf/RKN3u1aHTBbzy5caeh3CTAEfoBZyIuxsEhWcQisjIu09hNh3A2tmx6lRKUwFLTitvg3ElMT0Yder1wGbk+CCeWGIXGYk3XaNDvgjOBt3qtwkEL1uGTwJvKT4cpdNbNReZM8QKONNT6RgT2LsuyPP50QAdrfopqJ7JV5zrR1SpGZVN3543/TP85A7n5rD/4DSdml9uAVgBIoUwT/ofovMl+uw19MUX/JqzLLOO6OXIrX+kXZ+FWZfoh5z6mZf1k6JalwWCpuUkJVo+/5iUlCssDbpftnYAAAA="}};
const drawings = {
prev: 'M20 12H4m7-7-7 7 7 7',
grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
index: 'M3 6h2m4 0h12M3 12h2m4 0h12M3 18h2m4 0h12',
rotate: 'M18 6c3 1 4 3 4 5 0 4-5 6-10 6S2 15 2 11c0-3 3-5 9-6M8 2l4 3-4 4',
external: 'M5 19 19 5M6 5h13v13',
rook: 'M6 19h12M4 22h16M5 3v6l3 3-1 7h10l-1-7 3-3V3h-3v3h-3V3h-2v3H8V3z',
down: 'M12 3v13m-5-5 5 5 5-5M4 18v3h16v-3',
plus: 'M4 12h16M12 4v16',
minus: 'M4 12h16',
close: 'm5 5 14 14M5 19 19 5',
reset: 'M3 9V4h5M16 4h5v5m0 6v5h-5M8 20H3v-5M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
menu: 'M3 8h18M3 16h18',
mail: 'M2 5h20v14H2z M3 6l9 7 9-7',
home: 'M2 11l10-9 10 9M5 9v12h5v-7h4v7h5V9',
drag: 'M7 13V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2.4 7-6 7h-1c-3 0-5-2-6-4l-3-5q-.9-2 1-2c1 0 2 1 3 2Z',
phone: 'M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4q0 3-4 2C9 19 5 15 3 7Q2 3 5 3Z',
book: 'M5 4c1-1 4-1 7 1 3-2 6-2 10-1v15c-3-1-7-1-10 1-3-2-6-2-10-1V4h3m7 1v15',
link: 'M9 14l6-6M10 6l2-2a5.65 5.65 0 0 1 8 8l-2 2M14 18l-2 2a5.65 5.65 0 0 1-8-8l2-2',
copy: 'M8 8h12v13H8zM4 16H3V3h12v1',
check: 'm3 12 6 6L21 5',
linkedin:
'M3 8h4v13H3zM11 8h4v2c1-3 7-3 7 3v8h-4v-7q0-4-3 0v7h-4zM3 4a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
resume: 'M5 2h10l4 4v16H5zM14 3v5h5M9 12h6M9 16h6',
projects: 'M4 8h16a2 2 0 0 1 2 2v10H2V10a2 2 0 0 1 2-2M8 8V4h8v4M2 13h20M9 12v3h6v-3',
roles: 'M3 4h18v13H3zM8 21h8M12 17v4M7 9l2 2-2 2m5 0h4',
about: 'M3 8h15v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7zM18 9c6-2 6 6 0 6M8 5 7 2m6 3-1-3',
contact: 'M2 5h20v14H2z M3 6l9 7 9-7',
};
function icon(name) {
return (
'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-hidden="true"><path d="' +
drawings[name] +
'"/></svg>'
);
}
function postmark() {
return `<svg viewBox="0 0 88 46" class="postmark" aria-hidden="true" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.4">
<circle cx="64" cy="23" r="21"/><circle cx="64" cy="23" r="17.5" stroke-dasharray="1 3"/>
<path d="m52 18 23-4-14 18-1-9z M60 23l15-9-12 11 5 7 7-18"/>
<path d="M2 13c18-7 23 7 42 0M2 19c18-7 23 7 45 0M2 25c18-7 23 7 45 0M2 31c18-7 23 7 42 0"/>
</svg>`;
}
function plane() {
return content.paperPlane;
}
/* The set is an actual indexed mesh. Its indirect light is photographed in
Blender from three angles. The depth of each camera tells us which photo
can see the surface, so a move reveals the sides and backs of objects. */
const vertex = `#version 300 es
layout(location=0) in vec3 quantized;
layout(location=1) in float piece;
uniform vec4 poses[4];
uniform vec4 pivot[5];
flat out float actor;
uniform vec4 lens; // 2*f, 2*f*aspect, orbit (sin, cos)
uniform vec2 tilt;
uniform vec4 view; // Where the photographed gate sits in the window.
out vec3 world;
void main(){
world = quantized / 16384.;
actor=piece;
vec3 pos=world;
if(piece>=16.) {
actor=2.;
float row=mod(piece-16.,9.)/8.;
float swing=poses[3][int((piece-16.)/9.)];
float bend=row*row*swing;
pos+=vec3(.008*bend,.004*bend*swing,-.009*row*swing);
} else if(piece>=13.) {
actor=3.;
vec4 hinge=pivot[int(piece)-10];
float s=sin(hinge.w), c=cos(hinge.w);
pos.xy=hinge.xy+mat2(c,s,-s,c)*(pos.xy-hinge.xy);
} else if((piece>0.5 && piece<4.5)||piece>=10.){
bool swift=piece>=10.;
int k=swift ? int(piece)-10 : int(piece)-1;
if(swift)actor=1.;
vec4 pose=poses[k], anchor=pivot[k];
vec3 r=pos-anchor.xyz;
float a=pose.w, b=anchor.w;
if(swift){
r.y+=abs(r.x)*b;
r.x*=1.-.45*b*b;
b=0.;
}
r.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*r.xy;
r.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*r.yz;
pos=anchor.xyz+r+pose.xyz;
}
float behind = dot(pos.xz,vec2(-lens.z,lens.w));
float depth = 1.0 + behind*tilt.y - pos.y*tilt.x;
gl_Position = vec4(lens.x*dot(pos.xz,lens.wz),
lens.y*(pos.y*tilt.y + behind*tilt.x), depth-.5, depth);
gl_Position.xy = gl_Position.xy*view.xy + view.zw*depth;
}`;
const fragment = `#version 300 es
precision highp float;
in vec3 world;
flat in float actor;
uniform sampler2D atlas, scenery;
uniform vec4 crop;
out vec4 pixel;
uniform sampler2D c0, cL, cR;
uniform highp sampler2DShadow z0, zL, zR;
uniform vec4 project;
uniform float rotation;
uniform vec2 tilt;
uniform vec4 lamp;
uniform float strength, outdoors, dusk;
uniform vec4 spots[8];
uniform float glows[8];
vec3 evening(vec3 c) {
if (dusk <= 0.) return c;
float s = 0.;
for (int i = 0; i < 8; i++) {
if (glows[i] <= 0.) continue;
vec3 d = (world - spots[i].xyz) * spots[i].w;
s = max(s, glows[i] * (1. - smoothstep(.3, 1.25, dot(d, d))));
}
float lamp = smoothstep(.8, .97, dot(c, vec3(.3, .59, .11))) * step(c.b, c.r * .93);
return mix(c, mix(c * mix(vec3(.27, .27, .33), vec3(.9), lamp), min(vec3(1.), c * vec3(1.1, 1.07, 1.02)), s), dusk);
}
vec3 illuminate(vec3 albedo) {
if (strength <= .0) return albedo;
vec3 delta = (world - lamp.xyz) * lamp.w;
float spill = max(0.,1. - dot(delta,delta));
float diffuse = smoothstep(.03, .47, dot(albedo, vec3(.28,.57,.15)));
float glow = spill * spill * strength * (.24 + .76 * diffuse);
return albedo + glow * (vec3(1.,.65,.22) - albedo * vec3(.79,.52,.19));
}
vec3 uvz(vec2 rot){
float w = 1.0 + dot(world.xz,vec2(-rot.x,rot.y));
return vec3(0.5+vec2(dot(world.xz,rot.yx),world.y)*project.xy/w,1.0-.25/w);
}
float slope(vec3 dx,vec3 dy,vec2 d){
float area=dx.x*dy.y-dx.y*dy.x;
if(abs(area)<1e-14)return .006;
vec2 lean=vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/area;
return min(.006,1.6*dot(abs(lean),d));
}
float facing(vec3 normal,vec3 here,vec2 rot){
vec3 there=normalize(vec3(rot.x,0,-rot.y)-world);
float side=dot(normal,there)*sign(dot(normal,here));
return smoothstep(.015,.075,side);
}
float valid(highp sampler2DShadow buffer,vec3 q,vec3 dx,vec3 dy){
vec2 d=1.3/vec2(textureSize(buffer,0));
vec3 ref=vec3(q.xy,q.z-.00085-slope(dx,dy,d));
float coverage = min(min(texture(buffer,ref+vec3(d,0)),texture(buffer,ref-vec3(d,0))),
min(texture(buffer,ref+vec3(d.x,-d.y,0)),texture(buffer,ref-vec3(d.x,-d.y,0))));
float outside = max(abs(q.x-.5),abs(q.y-.5));
return smoothstep(.9,1.,coverage)*(1.0-smoothstep(.497,.5,outside));
}
vec3 nearby(vec3 q,vec3 dx,vec3 dy){
float area=dx.x*dy.y-dx.y*dy.x;
if(abs(area)<1e-14)return vec3(0);
vec2 lean=vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/area;
vec2 texel=1./vec2(textureSize(z0,0));
float far=2.;
for(int i=0;i<8;i++){
for(int k=0;k<4;k++){
vec2 way=k<2?vec2(0,k*2-1):vec2(k*2-5,0);
vec2 by=way*far*texel, on=q.xy+by;
float z=q.z+dot(lean,by);
if(max(abs(on.x-.5),abs(on.y-.5))<.497
&&texture(z0,vec3(on,z-.0012))>.99&&texture(z0,vec3(on,z+.0012))<.01)
return vec3(on+way*texel,1);
}
far=far*1.45+1.;
}
return vec3(0);
}
vec3 sampleSurface(sampler2D plate,vec2 uv,float row,vec3 dx,vec3 dy){
vec2 gx=.66*dx.xy,gy=.66*dy.xy;
vec2 size=vec2(textureSize(plate,0));
float reach=max(length(gx*size),length(gy*size));
gx*=min(1.,9./max(reach,1.));gy*=min(1.,9./max(reach,1.));
if(actor<.5)return textureGrad(plate,uv,gx,gy).rgb;
vec2 tile=(uv-crop.xy)/crop.zw;
vec2 part=crop.zw*vec2(1,3);
return textureGrad(atlas,vec2(tile.x,(row+tile.y)/3.),gx/part,gy/part).rgb;
}
void main(){
vec3 m=uvz(vec2(0,1)), l=uvz(vec2(-project.z,project.w)), r=uvz(project.zw);
vec3 mx=dFdx(m),my=dFdy(m),lx=dFdx(l),ly=dFdy(l),rx=dFdx(r),ry=dFdy(r);
vec3 normal=normalize(cross(dFdx(world),dFdy(world))+vec3(0,0,1e-12));
vec2 sx=.66*dFdx(world.xy)/1.72,sy=.66*dFdy(world.xy)/1.72;
if(actor>6.5) {
vec2 uv=.5+world.xy/(vec2(1.72,.48)*(1.+world.z));
uv.y=actor>8.5 ? (4.+uv.y)*.2 : (actor-7.+uv.y)*.4;
vec3 sky=textureGrad(scenery,uv,sx,sy).rgb;
pixel=vec4(mix(sky,sky*vec3(.2,.24,.36),dusk),1.);
return;
}
vec3 middle = sampleSurface(c0,m.xy,0.,mx,my);
float turn=rotation*asin(project.z);
vec3 here=vec3(sin(turn)*tilt.y,tilt.x,-cos(turn)*tilt.y)-world;
bool paper=actor<.5;
float visible = valid(z0,m,mx,my)*(paper?facing(normal,here,vec2(0,1)):1.);
float move = abs(rotation);
float fade = smoothstep(.001,.032,max(move,abs(tilt.x)/project.z));
if(fade<.001 || (visible>.998 && move<.4)){
pixel=vec4(evening(illuminate(middle)),1);
return;
}
float direction=smoothstep(-.16,.16,rotation), left=0., right=0.;
if(direction>0.){
right=valid(zR,r,rx,ry);
if(paper&&right>0.)right*=facing(normal,here,project.zw);
}
if(direction<1.||right<.998){
left=valid(zL,l,lx,ly);
if(paper&&left>0.)left*=facing(normal,here,vec2(-project.z,project.w));
}
if(direction<=0.&&left<.998){
right=valid(zR,r,rx,ry);
if(paper&&right>0.)right*=facing(normal,here,project.zw);
}
float side=smoothstep(.4,1.0,move)*.76;
float a=left*mix(1.,.12*(1.-right),direction);
float b=right*mix(.12*(1.-left),1.,direction);
vec3 other=vec3(0);
if(a>0.)other+=a*sampleSurface(cL,l.xy,1.,lx,ly);
if(b>0.)other+=b*sampleSurface(cR,r.xy,2.,rx,ry);
other/=max(a+b,.001);
float weight=max(1.0-visible,side)*fade*min(1.,(a+b)*5.);
vec3 color=mix(middle,other,weight);
float seen=visible+left+right;
if(paper&&seen<.3){
float close=max(texture(z0,vec3(m.xy,m.z-.006)),
rotation<0.?texture(zL,vec3(l.xy,l.z-.006)):texture(zR,vec3(r.xy,r.z-.006)));
vec3 nearSide=rotation<0.?sampleSurface(cL,l.xy,1.,lx,ly):sampleSurface(cR,r.xy,2.,rx,ry);
vec3 gap=mix(vec3(.29,.135,.06),vec3(.72,.62,.51),outdoors*smoothstep(.05,.12,world.y));
vec3 guess=mix(gap,mix(middle,nearSide,smoothstep(.5,1.,move)),close);
vec3 next=nearby(m,mx,my);
if(next.z>0.)guess=sampleSurface(c0,next.xy,0.,mx,my);
color=mix(guess,color,smoothstep(0.,.3,seen));
}
pixel=vec4(evening(illuminate(color)),1);
}`;
function program(gl, fs) {
const p = gl.createProgram();
for (const [type, code] of [
[gl.VERTEX_SHADER, vertex],
[gl.FRAGMENT_SHADER, fs],
]) {
const sh = gl.createShader(type);
gl.shaderSource(sh, code);
gl.compileShader(sh);
gl.attachShader(p, sh);
gl.deleteShader(sh);
}
gl.linkProgram(p);
return p;
}
function uniforms(gl, p) {
if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
const u = {};
for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
const name = gl.getActiveUniform(p, i).name;
u[name] = gl.getUniformLocation(p, name);
}
return { p, u };
}
async function getAsset(file, signal) {
const response = await fetch('assets/' + file, { signal });
if (!response.ok) throw Error('Missing ' + file);
return response;
}
function unfold3d(buf) {
const [v, n] = new Uint32Array(buf, 0, 2);
const bytes = new Uint8Array(buf, 8);
const xyz = new Int16Array(3 * v);
for (let axis = 0; axis < 3; axis++) {
const low = 2 * v * axis, high = low + v;
for (let i = 0, at = axis, was = 0; i < v; i++, at += 3) {
const z = bytes[low + i] | (bytes[high + i] << 8);
xyz[at] = was += (z >>> 1) ^ -(z & 1);
}
}
const actors = bytes.slice(6 * v, 7 * v);
const indices = new Uint32Array(n);
for (let j = 0, k = 7 * v, prev = 0; j < n; j++) {
let byte,
num = 0,
shift = 0;
do {
byte = bytes[k++];
num |= (byte & 127) << shift;
shift += 7;
} while (byte > 127);
prev += (num >>> 1) ^ -(num & 1);
indices[j] = prev;
}
return { xyz, indices, actors };
}
async function unpack(key, signal) {
const res = await getAsset(key + '.mesh', signal);
const stream = res.body.pipeThrough(new DecompressionStream('gzip'));
const buf = await new Response(stream).arrayBuffer();
return (await backstage(buf)) || unfold3d(buf);
}
const flat = { imageOrientation: 'flipY', premultiplyAlpha: 'none' };
let helper;
async function backstage(job) {
if (helper === undefined) {
try {
const work = `${unfold3d}
onmessage = async ({ data: [id, job] }) => {
try {
if (job instanceof ArrayBuffer) {
const m = unfold3d(job);
postMessage([id, m], [m.xyz.buffer, m.indices.buffer, m.actors.buffer]);
} else {
const image = await createImageBitmap(job, ${JSON.stringify(flat)});
postMessage([id, image], [image]);
}
} catch { postMessage([id]); }
}`;
const url = URL.createObjectURL(new Blob([work], { type: 'text/javascript' }));
const worker = new Worker(url);
const waiting = new Map();
let count = 0;
worker.onmessage = ({ data: [id, done] }) => {
waiting.get(id)?.(done);
waiting.delete(id);
};
worker.onerror = () => {
helper = null;
for (const answer of waiting.values()) answer();
};
helper = (job) => new Promise((answer) => {
waiting.set(++count, answer);
worker.postMessage([count, job]);
});
} catch {
helper = null;
}
}
return helper?.(job);
}
const darkroom = async (blob) => (await backstage(blob)) || createImageBitmap(blob, flat);
let modern = false;
const photoFile = (name) => name + (modern && content.avif.includes(name) ? '.avif' : '.webp');
async function photo(name, signal) {
const file = photoFile(name);
if (file.endsWith('.webp')) return develop(file, signal);
try {
return await develop(file, signal);
} catch (e) {
if (signal.aborted) throw e;
return develop(name + '.webp', signal);
}
}
async function develop(file, signal) {
const res = await getAsset(file, signal);
const blob = await res.blob();
await (unpacking = unpacking.then(nextPaint));
if (window.createImageBitmap) {
try {
return await darkroom(blob);
} catch {
/* Older WebKit releases can still decode the original WebP. */
}
}
const url = URL.createObjectURL(blob);
const image = new Image();
image.src = url;
try {
await image.decode();
return image;
} finally {
URL.revokeObjectURL(url);
}
}
let unpacking = Promise.resolve();
const nextPaint = () => new Promise((resolve) => requestAnimationFrame(() => setTimeout(resolve, 0)));
class Renderer {
constructor(canvas) {
this.lamp = new Float32Array(4);
this.strength = this.dusk = 0;
this.spots = new Float32Array(32);
this.glows = new Float32Array(8);
this.canvas = canvas;
const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: true });
if (!gl) throw Error('3D unavailable');
this.gl = gl;
this.depthProgram = program(gl, '#version 300 es\nprecision highp float;\nvoid main(){}');
this.mainProgram = program(gl, fragment);
this.parallel = gl.getExtension('KHR_parallel_shader_compile');
gl.enable(gl.DEPTH_TEST);
gl.depthFunc(gl.LEQUAL);
}
async prepare(signal) {
if (this.shade) return;
const gl = this.gl;
if (this.parallel) {
while (
!gl.getProgramParameter(this.mainProgram, this.parallel.COMPLETION_STATUS_KHR) ||
!gl.getProgramParameter(this.depthProgram, this.parallel.COMPLETION_STATUS_KHR)
) {
await nextPaint();
if (signal.aborted || gl.isContextLost()) return;
}
}
this.bake = uniforms(gl, this.depthProgram);
this.shade = uniforms(gl, this.mainProgram);
gl.useProgram(this.shade.p);
['c0', 'cL', 'cR', 'z0', 'zL', 'zR', 'atlas'].forEach((name, i) =>
gl.uniform1i(this.shade.u[name], i),
);
}
async load(key, camera, signal) {
if (this.kept?.key === key) {
this.release();
Object.assign(this, this.kept);
this.kept = null;
this.poses.fill(0);
this.attach();
return true;
}
const images = [];
let disposed = false;
const fine = this.fine = this.gl.getParameter(this.gl.MAX_TEXTURE_SIZE) >= 8192 && !(navigator.maxTouchPoints && Math.min(screen.width, screen.height) < 700);
const decode = async (suffix, scene = key) => {
const name = scene + suffix;
const image = await photo(name + (fine && content.fine.includes(name) ? '-hd' : ''), signal);
if (disposed) image.close?.();
else images.push(image);
return image;
};
try {
const [mesh, atlas, middle, scenery] = await Promise.all([
unpack(key, signal),
decode('-actors0', camera.atlas),
decode(0),
key === 'garden' || key === 'garden-wide' ? decode('', 'scenery') : null,
this.prepare(signal),
]);
if (signal.aborted || this.gl.isContextLost()) return false;
this.release();
this.key = key;
this.outdoors = key.startsWith('garden');
return await this.upload(camera, mesh, atlas, middle, scenery, signal);
} finally {
disposed = true;
for (const image of images) image.close?.();
}
}
async sides(signal) {
if (this.sided) return true;
const { gl, key } = this;
const pieces = await photo((this.camera.atlas || key) + '-actors2', signal);
try {
const gone = () => signal.aborted || gl.isContextLost() || this.key !== key || !this.whole;
await nextPaint();
const atlas = !gone() && this.textures.find((t) => t.slot === 6)?.texture;
if (!atlas || !(await this.pour(pieces, gone, { atlas }))) return false;
this.attach();
} finally {
pieces.close?.();
}
for (const [slot, side] of [[1, -1], [2, 1]]) {
const name = key + side;
const image = await photo(name + (this.fine && content.fine.includes(name) ? '-hd' : ''), signal);
try {
const gone = () => signal.aborted || gl.isContextLost() || this.key !== key || !this.whole;
await nextPaint();
const texture = !gone() && (await this.pour(image, gone));
if (!texture) return false;
this.plate(slot, image, texture);
this.attach();
} finally {
image.close?.();
}
}
return (this.sided = true);
}
async upload(camera, { xyz, indices, actors }, atlas, middle, scenery, signal) {
this.camera = camera;
this.count = indices.length;
const gl = this.gl;
this.buffers = [];
this.textures = [];
const upload = (which, data) => {
const buf = gl.createBuffer();
this.buffers.push(buf);
gl.bindBuffer(which, buf);
gl.bufferData(which, data, gl.STATIC_DRAW);
};
upload(gl.ARRAY_BUFFER, xyz);
upload(gl.ELEMENT_ARRAY_BUFFER, indices);
upload(gl.ARRAY_BUFFER, actors);
this.point();
const gone = () => signal.aborted || gl.isContextLost();
for (const [slot, image] of [[6, atlas], [7, scenery]]) {
if (!image) continue;
const texture = await this.pour(image, gone, { rows: slot === 6 ? 3 : 1 });
if (!texture) return false;
this.hang(slot, texture);
}
this.poses = new Float32Array(16);
this.pivots = new Float32Array(20);
Object.values(camera.pivots).forEach((p, i) => this.pivots.set(p, 4 * i));
const front = await this.pour(middle, gone);
if (!front) return false;
this.plate(0, middle, front);
for (const slot of [1, 2]) {
this.texture(slot, gl.NEAREST);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
this.texture(3 + slot, gl.NEAREST);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, 1, 1, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, new Uint32Array(1));
}
this.sided = false;
this.whole = true;
this.attach();
return true;
}
plate(i, img, texture) {
const { gl, camera } = this;
this.hang(i, texture);
const fbo = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
gl.drawBuffers([gl.NONE]);
gl.readBuffer(gl.NONE);
try {
const zMap = this.texture(3 + i, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
const w = Math.min(2560, img.width);
const h = Math.round(w / camera.a);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, zMap, 0);
if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
throw Error('Depth map unavailable');
this.point();
gl.viewport(0, 0, w, h);
this.paint(this.bake, [0, -1, 1][i], 0);
} finally {
gl.bindFramebuffer(gl.FRAMEBUFFER, null);
gl.deleteFramebuffer(fbo);
}
}
async pour(image, gone, { rows = 1, atlas } = {}) {
const gl = this.gl;
const { width, height } = image;
const texture = atlas || gl.createTexture();
const up = atlas ? height / 2 : 0;
const hold = () => {
gl.activeTexture(gl.TEXTURE8);
gl.bindTexture(gl.TEXTURE_2D, texture);
};
const drop = () => {
if (!atlas) gl.deleteTexture(texture);
return null;
};
hold();
if (!atlas) {
for (const [name, value] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
gl.texParameteri(gl.TEXTURE_2D, name, value);
gl.texStorage2D(gl.TEXTURE_2D, 1 + Math.floor(Math.log2(Math.max(width, height * rows))), gl.RGBA8, width, height * rows);
if (rows > 1) {
const fbo = gl.createFramebuffer();
gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
gl.clear(gl.COLOR_BUFFER_BIT);
gl.bindFramebuffer(gl.FRAMEBUFFER, null);
gl.deleteFramebuffer(fbo);
}
}
if (window.ImageBitmap && image instanceof ImageBitmap) {
const copy = (y, part) => {
const from = performance.now();
hold();
gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, up + y, gl.RGBA, gl.UNSIGNED_BYTE, part);
return performance.now() - from;
};
const band = Math.ceil(1.6e6 / width), most = this.outdoors ? 12 : 4;
let spent = 0;
if (CSS.supports('-moz-appearance', 'none')) copy(0, image);
else for (let y = 0; y < height; y += band) {
const part = await createImageBitmap(image, 0, y, width, Math.min(band, height - y), { premultiplyAlpha: 'none' });
if (gone()) return part.close(), drop();
const took = copy(y, part);
part.close();
if (!y && took < 3 && this.outdoors) {
if ((this.poured = (this.poured || 0) + took) > 5) {
await nextPaint();
this.poured = 0;
if (gone()) return drop();
}
this.poured += copy(0, image);
if (this.poured > 5) {
await nextPaint();
this.poured = 0;
}
if (gone()) return drop();
break;
}
if ((spent += took) < most) continue;
spent = 0;
await nextPaint();
if (gone()) return drop();
}
} else {
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, up, gl.RGBA, gl.UNSIGNED_BYTE, image);
gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
}
hold();
gl.generateMipmap(gl.TEXTURE_2D);
gl.bindTexture(gl.TEXTURE_2D, null);
return texture;
}
point() {
const gl = this.gl;
const [xyz, indices, actors] = this.buffers;
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
gl.bindBuffer(gl.ARRAY_BUFFER, xyz);
gl.vertexAttribPointer(0, 3, gl.SHORT, false, 0, 0);
gl.enableVertexAttribArray(0);
gl.bindBuffer(gl.ARRAY_BUFFER, actors);
gl.vertexAttribPointer(1, 1, gl.UNSIGNED_BYTE, false, 0, 0);
gl.enableVertexAttribArray(1);
}
attach() {
const { gl, camera } = this;
this.point();
for (const { slot, texture } of this.textures) {
gl.activeTexture(gl.TEXTURE0 + slot);
gl.bindTexture(gl.TEXTURE_2D, texture);
}
gl.useProgram(this.shade.p);
gl.uniform1i(this.shade.u.scenery, this.textures.some((t) => t.slot === 7) ? 7 : 0);
gl.uniform4fv(this.shade.u.crop, camera.crop);
gl.uniform1f(this.shade.u.outdoors, this.outdoors ? 1 : 0);
gl.uniform4f(
this.shade.u.project,
camera.f,
camera.f * camera.a,
Math.sin(camera.yaw),
Math.cos(camera.yaw),
);
}
hang(slot, texture) {
const g = this.gl;
const old = this.textures.findIndex((t) => t.slot === slot);
if (old >= 0) g.deleteTexture(this.textures.splice(old, 1)[0].texture);
this.textures.push({ slot, texture });
g.activeTexture(g.TEXTURE0 + slot);
g.bindTexture(g.TEXTURE_2D, texture);
return texture;
}
texture(slot, filter) {
const g = this.gl;
const texture = this.hang(slot, g.createTexture());
for (const prop of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER])
g.texParameteri(g.TEXTURE_2D, prop, filter);
for (const prop of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T])
g.texParameteri(g.TEXTURE_2D, prop, g.CLAMP_TO_EDGE);
return texture;
}
paint({ p, u }, x, y, view = [1, 1, 0, 0]) {
const g = this.gl;
const { f, a, yaw } = this.camera;
g.clear(g.DEPTH_BUFFER_BIT | g.COLOR_BUFFER_BIT);
g.useProgram(p);
g.uniform4f(u.lens, 2 * f, 2 * f * a, Math.sin(x * yaw), Math.cos(x * yaw));
g.uniform2f(u.tilt, Math.sin(y), Math.cos(y));
g.uniform4fv(u.view, view);
if (u.rotation) {
g.uniform1f(u.rotation, x);
g.uniform4fv(u.lamp, this.lamp);
g.uniform1f(u.strength, this.strength);
g.uniform1f(u.dusk, this.dusk);
g.uniform4fv(u['spots[0]'], this.spots);
g.uniform1fv(u['glows[0]'], this.glows);
g.uniform4fv(u['poses[0]'], this.poses);
g.uniform4fv(u['pivot[0]'], this.pivots);
}
g.drawElements(g.TRIANGLES, this.count, g.UNSIGNED_INT, 0);
}
draw(x, y, view) {
this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
this.paint(this.shade, x, y, view);
}
leave() {
if (!this.whole || !this.outdoors || navigator.maxTouchPoints) return this.release();
this.discard(this.kept);
const { key, camera, count, buffers, textures, poses, pivots, outdoors, whole, sided } = this;
this.kept = { key, camera, count, buffers, textures, poses, pivots, outdoors, whole, sided };
this.buffers = this.textures = null;
this.whole = this.sided = false;
}
release() {
this.discard(this);
this.buffers = this.textures = null;
this.whole = this.sided = false;
}
discard(scene) {
for (const buf of scene?.buffers || []) this.gl.deleteBuffer(buf);
for (const { texture } of scene?.textures || []) this.gl.deleteTexture(texture);
}
}
const gestures = {
garden: { breeze: 3.25 },
roles: { first: 1.76 },
contact: { phone: 1.28, mail: 1.55 },
about: { cooking: 1.15 },
projects: { bench: 1.22 },
};
const arrival = {
garden: 'breeze',
roles: 'first',
contact: 'mail',
projects: 'bench',
about: 'cooking',
};
function pose(renderer, key, id, u) {
const bones = renderer.poses,
pivot = renderer.pivots;
bones.fill(0);
pivot[3] = pivot[7] = pivot[11] = pivot[15] = pivot[19] = 0;
const a = Math.PI * u;
const ease = Math.sin(a) ** 2;
const nod = Math.sin(4 * a) * ease;
if (key === 'garden') {
for (let i = 0; i < 2; i++) {
const t = Math.max(0, u - 0.18 * i);
const force = (1 - Math.exp(-16 * t)) * Math.exp(-3.1 * t) * (1 - u ** 4);
pivot[15 + i * 4] = (i ? 0.2 : 0.34) * force * Math.sin(t * (i ? 15 : 18.8));
}
for (let i = 0; i < 4; i++) {
const t = clamp((u - 0.055 * i) / 0.835, 0, 1) * Math.PI;
const wave = Math.sin(t) ** 2;
bones[12 + i] = wave * (0.48 + 0.43 * Math.sin(5.2 * t + i * 0.25));
if (i === 3) break;
const k = i * 4;
const step = clamp((u - 0.12 - 0.17 * i) / 0.34, 0, 1);
const hops = Math.abs(Math.sin(step * Math.PI * 3)) * Math.sin(step * Math.PI);
bones[k] = (i === 1 ? 1 : -1) * 0.0045 * Math.sin(step * Math.PI);
bones[k + 1] = 0.0024 * hops;
bones[k + 3] = 0.13 * hops * (i === 1 ? -1 : 1);
}
} else if (key === 'roles') {
const run = Math.sin(a) ** 2;
const strain = u > 0.42 && u < 0.71 ? Math.sin(((u - 0.42) * Math.PI) / 0.29) ** 2 : 0;
bones[0] = 0.016 * run + 0.0016 * Math.sin(16 * a) * strain;
bones[1] = -0.001 * run + 0.0027 * strain;
bones[2] = -0.012 * run;
bones[3] = -0.12 * strain + 0.064 * Math.sin(6 * a) * ease;
} else if (key === 'contact') {
if (id === 'phone') {
bones[1] = 0.0028 * ease;
bones[3] = Math.sin(17 * a) * ease * 0.07;
} else {
bones[4] = nod * 0.009;
bones[7] = nod * 0.093;
}
} else if (key === 'about') {
bones[3] = 0.33 * nod;
pivot[3] = -0.26 * ease;
} else if (key === 'projects') {
bones[0] = 0.011 * nod;
bones[2] = -0.013 * ease;
bones[3] = -0.034 * nod;
}
}
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let reduceMotion = preference.matches;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const soften = (raw) => raw / (1 + raw ** 4) ** 0.25;
const harden = (x) => {
const v = clamp(x, -0.985, 0.985);
return v / (1 - v ** 4) ** 0.25;
};
const tiltLimit = 0.038;
const $ = (sel) => document.querySelector(sel);
function project(camera, p, x, y, offset) {
const [u, v, depth] = p;
const a = camera.yaw * x;
const X = ((u - 0.5) * depth) / camera.f + (offset?.[0] || 0);
const Y = ((0.5 - v) * depth) / camera.f / camera.a + (offset?.[1] || 0);
const Z = depth - 1 + (offset?.[2] || 0);
const z = Z * Math.cos(a) - X * Math.sin(a);
const w = 1 + z * Math.cos(y) - Y * Math.sin(y);
return [
0.5 + ((X * Math.cos(a) + Z * Math.sin(a)) * camera.f) / w,
0.5 - ((Y * Math.cos(y) + z * Math.sin(y)) * camera.f * camera.a) / w,
w,
];
}
function assetKey(key) {
const aspect = innerWidth / innerHeight;
const wide = key === 'garden' ? 2.59 : 1.84;
const name = key + (aspect > wide ? '-wide' : aspect <= 1.24 ? '-phone' : '');
return content.cameras[name] ? name : key;
}
const middleOf = (asset) => (/^contact(-wide)?$/.test(asset) && innerHeight > 520 ? 0.43 : 0.5);
function centerOf(key) {
return { projects: 0.56, about: 0.47, roles: 0.52, contact: 0.43 }[key] ?? 0.5;
}
function gateWidth(asset, w, h) {
const a = content.cameras[asset].a;
if (asset.endsWith('-wide')) {
const scale =
asset === 'garden-wide' ? 1.036 : asset === 'roles-wide' && h < 520 ? 1.09 : 1.195;
return Math.max(w, h * a * scale);
}
if (asset === 'garden') {
const limit = clamp(2.82 * h - 183, 2.14 * h, 2.59 * h);
return Math.max(w, h * (w / h < 0.7 ? 1.24 : w / h < 0.8 ? 1.14 : 1.02), Math.min(w * (w / h >= 1.08 ? 1.95 : w / h < 0.8 ? 2.36 : 2.1), limit));
}
return Math.max(w, h * a, asset.endsWith('-phone') ? Math.min(w * 1.16, h * 1.5) : 0);
}
class Stage {
constructor(el) {
this.el = el;
el.innerHTML =
'<div class="lens"><div class="picture"><div class="gate"><img alt="" draggable="false"><canvas aria-hidden="true"></canvas></div></div><div class="targets"></div></div>';
this.lens = $('.lens');
this.picture = $('.picture');
this.canvas = $('canvas');
this.targets = $('.targets');
this.preview = $('.picture img');
this.previews = [];
this.previewed = new Set();
this.memory = new Map();
this.pins = [];
this.bindGestures();
const sizeObserver = new ResizeObserver(() => this.resize());
sizeObserver.observe(el);
sizeObserver.observe($('.paper'));
document.addEventListener('visibilitychange', () => {
if (!document.hidden) this.wake();
});
this.canvas.addEventListener('webglcontextlost', (e) => {
e.preventDefault();
this.fallback();
});
this.canvas.addEventListener('webglcontextrestored', () => {
this.renderer = null;
this.upgrade();
});
preference.addEventListener('change', (event) => {
reduceMotion = event.matches;
if (!this.key) return;
if (reduceMotion) this.fallback();
else this.upgrade();
});
}
mount(key, items, selected, decoded, fromArticle = false) {
const asset = assetKey(key);
const changed = this.asset !== asset;
if (changed) {
this.abort?.abort();
this.abort = new AbortController();
this.renderer?.leave();
this.live = this.turns = false;
this.canvas.classList.remove('ready');
this.key = key;
this.litId = null;
this.light = this.dusk = 0;
this.asked = null;
this.cue = null;
this.asset = asset;
this.vertical = asset.endsWith('-phone');
this.wide = asset.endsWith('-wide');
this.meta = content.cameras[asset];
this.el.dataset.scene = key;
this.tx = this.x = 0;
this.ty = this.y = 0;
this.zoom = 1;
this.fx = this.fy = 0.5;
const incoming =
decoded?.naturalWidth && decoded.src.endsWith('/' + photoFile(asset + '-small'))
? decoded
: new Image();
incoming.alt = '';
incoming.draggable = false;
this.preview.replaceWith(incoming);
this.preview = incoming;
const tint = (name) => (content.tints[name] ? `url("data:image/webp;base64,${content.tints[name]}")` : 'none');
incoming.style.backgroundImage = tint(asset);
this.picture.style.setProperty('--tint', tint(asset + '-phone'));
if (!incoming.src) incoming.src = 'assets/' + photoFile(asset + '-small');
const others = [asset + '-small.webp', asset + '0.webp'].filter((file) => !incoming.src.endsWith('/' + file));
incoming.onerror = () => {
const next = others.shift();
if (next) incoming.src = 'assets/' + next;
else incoming.onerror = null;
};
this.addTargets(items);
}
this.glide = false;
if (changed) this.still = performance.now() + 650;
if (selected !== this.selected && !changed) {
this.focusStart = this.time = performance.now();
this.travel = reduceMotion ? null : this.placement;
}
if (selected !== this.selected && selected && !fromArticle) this.perform(selected);
this.selected = selected;
this.attend(selected);
this.captionOnLeft = selected && $('.paper').classList.contains('opposite');
if (!this.memory.has(asset)) {
this.memory.set(asset, { x: 0, y: 0, fx: this.defaultX(), fy: this.defaultY(), home: this.defaultY(), zoom: 1 });
}
const room = this.memory.get(asset);
this.focus = this.pins.find((pin) => pin.id === selected);
this.user = this.focus ? { ...room } : room;
if (selected) this.fetchAhead(selected);
if (changed || reduceMotion || fromArticle) {
this.travel = null;
this.fx = this.user.fx;
this.fy = this.user.fy;
this.zoom = this.user.zoom;
}
for (const { el, id } of this.pins) {
el.inert = !!selected;
el.classList.toggle('chosen', id === selected);
const seen = opened.has(id.replace(/^read-/, ''));
if (el.classList.contains('read') !== seen) {
el.classList.toggle('read', seen);
el.querySelector('.pin').innerHTML = icon(seen ? 'check' : 'plus');
if (seen) el.setAttribute('aria-label', el.querySelector('.hint').textContent + ', opened');
}
el.setAttribute('aria-current', id === selected ? 'true' : 'false');
el.href = '#' + (id === selected ? key : address(id));
}
this.sync();
this.resize();
if (changed || this.aside) this.upgrade();
}
stepAside() {
if (this.live || this.aside || !this.abort || reduceMotion) return;
this.aside = true;
this.abort.abort();
}
stepBack() {
if (this.aside) this.upgrade();
}
defaultX() {
return this.wide ? 0.5 : centerOf(this.key);
}
defaultY() {
return middleOf(this.asset);
}
reframe(point) {
if (!point || (!this.vertical && !this.wide)) return point;
const [u, v, d, w, h = 0] = point;
const room = content.cameras[this.key];
const x = this.meta.f / room.f,
y = (x * this.meta.a) / room.a;
return [0.5 + (u - 0.5) * x, 0.5 + (v - 0.5) * y, d, w * x, h * y];
}
lower(width = this.width) {
return this.w / this.h < 0.8 ? clamp((width - this.h) / 2, 0, this.h * 0.05) : 0;
}
roomView(key) {
const asset = assetKey(key);
const { w, h } = this;
const stop = this.memory.get(asset);
const width = gateWidth(asset, w, h) * (stop?.zoom ?? 1);
const height = width / content.cameras[asset].a;
const fx = stop?.fx ?? (asset.endsWith('-wide') ? 0.5 : centerOf(key));
const fy = stop?.fy ?? middleOf(asset);
const left = clamp(w / 2 - width * fx, w - width, 0);
const low = key === 'garden' && height < h - 0.01 ? this.lower(width) : 0;
const extra = low || height < h ? Math.max(0, (Math.max(width, h) - height) / 2) : 0;
const top = clamp(h / 2 + low - height * fy, h - height - extra, extra);
return { width, height, left, top, asset, key };
}
objectBox() {
const active = this.pins.find((p) => p.id === this.selected && !p.el.hidden);
if (!active || !this.placement) return null;
const point = active.center || active.p;
const offset = this.live && active.id === 'first' ? this.renderer.poses : null;
const [u, v] = project(this.meta, point, this.x, this.y, offset);
const { left, top, zoom } = this.placement;
return {
x: left + this.width * zoom * u,
y: top + this.height * zoom * v,
size: this.width * zoom * point[3] * (active.center ? 1 : 1.3),
};
}
objectAt(x, y) {
for (const { el, id } of this.pins) {
if (el.hidden || id === this.selected) continue;
const r = el.getBoundingClientRect();
if (r.width && x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return id;
}
return null;
}
addTargets(items) {
this.targets.replaceChildren();
this.pins = [];
this.previews = [];
for (const [i, item] of items.entries()) {
const custom = this.reframe(item.point);
const p =
this.meta.points[item.id] ||
this.meta.points['read-' + item.id] ||
custom;
if (!p) continue;
const a = document.createElement('a');
a.className = 'hotspot';
a.dataset.link = item.id;
a.draggable = false;
a.style.setProperty('--delay', 60 + i * 43 + 'ms');
a.setAttribute('aria-label', item.label);
const home = this.key === 'garden';
if (home) {
a.setAttribute('aria-description', glimpses[item.id]);
a.innerHTML = '<span class="pin"><span class="peek"></span></span><span class="plate">' + escape(item.label) + '</span>';
const pane = a.querySelector('.peek');
const peek = new Image();
peek.onload = () => {
pane.style.backgroundImage = 'url("' + peek.src + '")';
this.previewed.add(item.id);
a.classList.add('has-peek');
};
peek.fetchPriority = 'low';
const go = () => (peek.src = 'assets/' + item.id + '-peek.webp');
this.previewed.has(item.id) ? go() : this.previews.push(go);
} else {
const symbol = this.key === 'contact' ? (item.id === 'email' ? 'mail' : item.id) : 'plus';
a.innerHTML = '<span class="pin">' + icon(symbol) + '</span><span class="hint"></span>';
a.querySelector('.hint').textContent = a.dataset.name = item.label;
}
this.targets.append(a);
this.pins.push({
el: a,
id: item.id,
p,
center: this.reframe(item.lift),
window: home && this.meta.glass[item.id],
});
}
}
fetchPreviews() {
for (const go of this.previews.splice(0)) go();
document.fonts?.load('italic 400 40px Ink').catch(() => {});
}
async upgrade() {
if (this.aside) {
this.aside = false;
this.abort = new AbortController();
}
const key = this.key;
const { signal } = this.abort;
if (
reduceMotion ||
location.protocol === 'file:' ||
!window.DecompressionStream ||
navigator.connection?.saveData
) {
if (!reduceMotion) this.preview.decode().catch(() => {}).then(() => this.fetchPreviews());
return;
}
try {
await this.preview.decode().catch(() => {});
await this.settled;
if (signal.aborted || reduceMotion) return;
this.renderer ??= new Renderer(this.canvas);
const active = await this.renderer.load(this.asset, this.meta, signal);
if (!active || signal.aborted || reduceMotion) return;
if (pageTurn) await pageTurn.finished.catch(() => {});
if (signal.aborted || reduceMotion) return;
this.live = true;
this.renderer.strength = 0;
this.attend(this.litId);
this.show(this.asked);
this.perform(this.selected || arrival[key]);
this.resize();
this.sync();
this.canvas.classList.add('ready');
this.fetchPreviews();
this.widen(key, signal);
} catch (e) {
if (!signal.aborted) {
console.warn('Using the illustrated view.', e.message);
this.fallback();
}
}
}
async widen(key, signal) {
if (!this.renderer.sided) {
await new Promise((resolve) => {
this.hurry = resolve;
setTimeout(() => (window.requestIdleCallback ? requestIdleCallback(resolve, { timeout: 1500 }) : resolve()), 700);
});
try {
if (signal.aborted || !(await this.renderer.sides(signal))) return;
} catch (e) {
if (!signal.aborted) console.warn('Looking straight in.', e.message);
return;
}
}
if (signal.aborted || !this.live) return;
this.turns = true;
this.sync();
if (key === 'garden' && !this.shown) {
this.shown = true;
if (!this.litId && !this.dragged && !this.user.x && this.toZ === 1) {
this.turnStart = performance.now();
this.wake();
}
}
}
async invite() {
let last = null;
for (const { id } of [...this.pins, { id: null }]) {
if (this.key !== 'garden' || (this.litId ?? null) !== last || this.dragged || document.hidden || document.body.matches('.leaving')) return;
this.attend((last = id));
await new Promise((resolve) => setTimeout(resolve, 620));
}
}
fallback() {
this.abort?.abort();
this.abort = new AbortController();
this.cue = null;
this.renderer?.release();
this.live = this.turns = false;
this.canvas.classList.remove('ready');
this.x = this.y = 0;
this.sync();
this.paint();
if (!reduceMotion) this.fetchPreviews();
}
resize() {
if (!this.key || !this.user || this.paused) return;
if (this.asset !== assetKey(this.key)) {
this.mount(this.key, links(this.key), this.selected);
return;
}
this.w = this.el.clientWidth;
this.h = this.el.clientHeight;
if (!this.w || !this.h) return;
const view = this.memory.get(this.asset), middle = this.defaultY();
if (view && view.home !== middle) {
if (view.fy === view.home) view.fy = middle;
view.home = middle;
}
const a = this.meta.a;
const garden = this.key === 'garden';
const w = this.w,
h = this.h;
this.width = gateWidth(this.asset, w, h);
this.height = this.width / a;
this.centerX = w * 0.5;
this.centerY = h * 0.5;
this.narrow = false;
this.occluded = 0;
if (this.focus) this.frameObject();
this.tall = garden && this.height < h - 0.01;
if (this.tall) this.centerY += this.lower();
this.el.classList.toggle('extend', this.tall);
this.el.classList.toggle('tall-set', this.vertical);
this.el.setAttribute(
'aria-label',
this.key === 'garden'
? 'Miniature house. Pick a window. Drag or use the arrow keys to look around, scroll or press plus and minus to zoom, zero to reset.'
: pages[this.key].title + '. Choose an object or use the room list.',
);
this.el.classList.toggle('selected', Boolean(this.selected));
this.picture.style.width = this.width + 'px';
this.picture.style.height = this.height + 'px';
this.grain();
this.canvas.style.width = w + 'px';
this.canvas.style.height = h + 'px';
this.paint();
}
grain(moving) {
const { w, h } = this;
const budget = navigator.maxTouchPoints ? 4e6 : 9e6;
const density =
Math.min(Math.max(devicePixelRatio, 1.5), 3, Math.sqrt(budget / (w * h))) *
(moving ? this.ease || 1 : 1);
const pixels = [Math.round(w * density), Math.round(h * density)];
if (this.canvas.width === pixels[0] && this.canvas.height === pixels[1]) return false;
[this.canvas.width, this.canvas.height] = pixels;
return true;
}
keepUp(gap) {
this.streak = (this.streak || 0) + 1;
if (this.streak < 4) return false;
this.gap = (this.gap || 17) * 0.85 + Math.min(gap, 100) * 0.15;
if (this.gap > 23 && (this.ease || 1) > 0.75) {
this.ease = Math.max(0.75, (this.ease || 1) * 0.8);
this.gap = 17;
}
return this.live && this.grain(true);
}
frameObject() {
const paper = $('.paper');
const point = this.focus.center || this.focus.p;
const { w, h } = this;
this.narrow = paper.offsetWidth >= w - 1;
let clearWidth = w,
clearHeight = h;
if (this.narrow) {
this.occluded = paper.offsetHeight;
const header = Math.min(94, h * 0.12);
clearHeight = Math.max(1, h - header - this.occluded);
this.centerY = header + clearHeight / 2;
} else {
clearWidth = this.captionOnLeft ? w - paper.offsetLeft - paper.offsetWidth : paper.offsetLeft;
this.centerX = this.captionOnLeft ? w - clearWidth / 2 : clearWidth / 2;
}
const room = this.memory.get(this.asset);
const near = this.selected === 'rook' ? 1.3 : 1;
const desired = Math.max((this.vertical ? 1.84 : this.wide ? 1.71 : 1.54) * near, room.zoom);
const fitWidth = (0.86 * clearWidth) / (this.width * point[3]);
const fitHeight = (0.82 * clearHeight) / (this.height * (point[4] || point[3] * this.meta.a));
this.user.zoom = Math.max(1, Math.min(desired, fitWidth, fitHeight));
this.sync();
if (!this.travel) {
this.zoom = this.toZ;
this.fx = this.toX;
this.fy = this.toY;
}
}
place(zoom, fx, fy) {
const width = this.width * zoom,
height = this.height * zoom;
const extra = this.tall ? (Math.max(width, this.h) - height) / 2 : 0;
return [
clamp(this.centerX - width * fx, this.w - width, 0),
clamp(
this.centerY - height * fy,
this.h - height - extra - Math.max(0, this.occluded - 18),
extra,
),
];
}
paint() {
if (!this.meta || !this.w || !this.h) return;
let [left, top] = this.place(this.zoom, this.fx, this.fy);
if (this.travel && !this.dragged && !reduceMotion && this.travel.width === this.w) {
const source = this.travel;
const k = clamp((performance.now() - this.focusStart) / 510, 0, 1);
const t = 1 - (1 - k) ** 3 * (1 + 3 * k);
const [tx, ty] = this.place(this.toZ, this.toX, this.toY);
left = source.left + (tx - source.left) * t;
top = source.top + (ty - source.top) * t;
this.zoom = source.zoom + (this.toZ - source.zoom) * t;
if (k < 1) this.wake();
else {
this.travel = null;
this.fx = this.toX;
this.fy = this.toY;
}
} else this.travel = null;
const w = this.width * this.zoom,
h = this.height * this.zoom;
this.placement = { left, top, zoom: this.zoom, width: this.w };
this.picture.style.transform =
'translate3d(' + left + 'px,' + top + 'px,0) scale(' + this.zoom + ')';
this.canvas.style.transform =
'scale(' + 1 / this.zoom + ') translate(' + -left + 'px,' + -top + 'px)';
this.view = [
w / this.w,
h / this.h,
(2 * left + w) / this.w - 1,
1 - (2 * top + h) / this.h,
];
this.render();
for (const pin of this.pins) {
const offset = this.live && pin.id === 'first' ? this.renderer.poses : null;
const [u, v, depth] = project(this.meta, pin.p, this.x, this.y, offset);
let x = left + u * w,
y = top + v * h;
let bw = Math.max(44, w * pin.p[3]),
bh = Math.max(44, h * pin.p[4]);
if (this.key === 'contact') {
const push = Math.max(0, 50 - w * 0.098);
const gap = h * (this.vertical ? 0.039 : 0.082);
const split = Math.max(0, 47 - gap) / 2;
if (pin.id === 'email') x -= push;
if (pin.id === 'linkedin' || pin.id === 'resume') {
x += push;
y += pin.id === 'resume' ? split : -split;
bh = Math.min(bh, Math.max(44, gap));
}
}
const margin = this.key === 'garden' ? 20 : 16;
if (
!this.wide &&
this.key !== 'garden' &&
this.toZ === 1 &&
this.w / this.h > 1.8 &&
!this.selected
) {
const safe = Math.min(76, this.h * 0.19);
y = clamp(y, safe + 4, this.h - safe - 6);
}
if (this.vertical && this.key !== 'garden' && !this.selected) {
const over = Math.max(margin - x, x - this.w + margin);
if (over > 0 && over < bw / 2 + margin) x = clamp(x, margin + 4, this.w - margin - 4);
}
const mx = pin.window ? Math.min(margin, 32 - bw / 2) : margin;
const my = pin.window ? Math.min(margin, 32 - bh / 2) : margin;
pin.el.hidden = x < mx || y < my || x > this.w - mx || y > this.h - my;
pin.xy = [x, y];
if (pin.window) {
const yaw = this.meta.yaw * this.x;
const axis = (i) => {
const dx = pin.window[i],
dy = pin.window[i + 1],
dz = pin.window[i + 2];
const z = dz * Math.cos(yaw) - dx * Math.sin(yaw);
const px = dx * Math.cos(yaw) + dz * Math.sin(yaw);
const py = dy * Math.cos(this.y) + z * Math.sin(this.y);
const dw = (z * Math.cos(this.y) - dy * Math.sin(this.y)) / depth;
const scale = (w * this.meta.f) / depth;
return [scale * px + (0.5 - u) * w * dw, -scale * py + (0.5 - v) * h * dw, dw];
};
const [sx, skewY, px] = axis(0);
const [skewX, sy, py] = axis(3);
const matrix = `matrix3d(1,${skewY / sx},0,${px / sx},${skewX / sy},1,0,${py / sy},0,0,1,0,0,0,0,1)`;
pin.el.style.setProperty('--pane-matrix', matrix);
pin.el.style.setProperty('--pane-w', sx + 'px');
pin.el.style.setProperty('--pane-h', sy + 'px');
bw = Math.max(44, sx);
bh = Math.max(44, sy);
}
pin.el.classList.toggle('below', y < bh * 0.65 + 45);
const style = pin.el.style;
style.transform = 'translate3d(' + x + 'px,' + y + 'px,0) translate(-50%,-50%)';
style.width = bw + 'px';
style.height = bh + 'px';
if (pin.window) continue;
style.setProperty('--labelMin', 10 - x + 'px');
style.setProperty('--labelMax', this.w - 10 - x + 'px');
}
}
render() {
if (this.live && this.view) this.renderer.draw(this.x, this.y, this.view);
}
sync() {
if (!this.user) return;
this.turnStart = null;
this.tx = this.turns ? this.user.x : 0;
this.ty = this.turns ? this.user.y : 0;
[this.toX, this.toY] = this.focus
? project(this.meta, this.focus.center || this.focus.p, this.tx, this.ty)
: [this.user.fx, this.user.fy];
this.toZ = this.user.zoom;
this.el.dataset.depth = this.live ? 'on' : 'off';
this.el.dataset.turns = this.turns ? 'on' : 'off';
this.el.classList.toggle('magnified', this.toZ > 1.06);
this.moved =
this.toZ > 1.02 ||
Math.abs(this.tx) > 0.08 ||
Math.abs(this.ty) > 0.012 ||
Math.abs(this.user.fx - this.defaultX()) > 0.02;
this.updateTools?.();
this.wake();
}
fetchAhead(id) {
const next = Object.values(book).flat().find((i) => i.id === id);
if (!next || next.case || !hasPage(next) || !seen(next) || navigator.connection?.saveData || this.ahead?.id === id) return;
const files = book.about.includes(next)
? [matchMedia('(max-aspect-ratio: 1/1)').matches ? `assets/${id}-view-phone.webp` : seen(next)]
: [seen(next)];
this.ahead = {
id,
photos: files.map((src) => {
const img = new Image();
img.src = src;
img.decode().catch(() => {});
return img;
}),
};
}
attend(id) {
const changed = this.litId !== id;
this.litId = id;
if (id && inKitchen(this.key)) this.fetchAhead(id);
if (id && this.turnStart != null) {
this.user.x = this.tx = this.x;
this.turnStart = null;
}
if (!this.live || !this.renderer) return;
const pin = this.pins.find((p) => p.id === id);
this.lightGoal = 0;
if (pin) {
if (changed && !this.selected) this.light = 0;
const garden = this.key === 'garden';
this.renderer.lamp.set(this.beam(pin, garden ? 1.2 : 1.08));
this.lightGoal = garden ? 0.85 : this.selected ? 0.12 : 0.26;
}
this.wake();
}
beam(pin, reach) {
const [x, y, depth, dx, dy = 0] = pin.center || pin.p;
const { a, f } = this.meta;
const radius = (Math.max(dx, dy / a) * depth) / f;
return [((x - 0.5) * depth) / f, ((0.5 - y) * depth) / (f * a), depth - 1, 1 / Math.max(0.095, radius * reach)];
}
show(asked) {
this.asked = asked;
this.el.classList.toggle('asked', Boolean(asked));
const live = this.live && this.renderer;
this.duskGoal = asked?.size ? 1 : 0;
for (const [i, pin] of this.pins.entries()) {
const hint = pin.el.querySelector('.hint');
if (!hint) continue;
const [name, line] = asked?.get(pin.id) || [];
pin.el.classList.toggle('proof-of', Boolean(name));
if (name) hint.innerHTML = `<b>${escape(name)}</b> ${escape(line)}`;
else hint.textContent = pin.el.dataset.name;
const seen = pin.el.classList.contains('read') ? ', opened' : '';
if (!this.selected) pin.el.setAttribute('aria-label', (name ? `${name}. ${line}` : pin.el.dataset.name) + seen);
if (asked) pin.glow = name ? 1 : 0;
if (live && i < 8) this.renderer.spots.set(this.beam(pin, 0.95), i * 4);
}
if (live) this.wake();
}
perform(id) {
const duration = gestures[this.key]?.[id];
if (!duration || !this.live || reduceMotion) return;
if (this.cue?.id === id) return;
this.cue = { id, start: performance.now(), duration: duration * 1000 };
this.wake();
}
wake() {
if (this.key && !this.frame && !document.hidden && !this.paused)
this.frame = requestAnimationFrame((t) => this.tick(t));
}
tick(now) {
this.frame = 0;
if (document.hidden || this.paused) return;
const regrained = this.keepUp(now - (this.time || now - 16));
const dt = clamp(now - (this.time || now - 16), 1, 40);
this.time = now;
const ramp = clamp((now - (this.focusStart ?? -120)) / 105, 0.12, 1);
const pace = this.dragged ? 1 / 26 : this.glide ? 1 / 210 : this.wheeling > now ? 1 / 62 : ramp / 118;
const k = reduceMotion ? 1 : 1 - Math.exp(-dt * pace);
let moving = false;
const approach = (val, target) => {
if (Math.abs(val - target) < 0.00028) return target;
moving = true;
return val + (target - val) * k;
};
let x;
if (this.turnStart != null && !reduceMotion && this.live) {
const t = clamp((now - this.turnStart) / 2300, 0, 1);
x = 0.2 * Math.sin(Math.PI * t) ** 2;
if (t === 1) {
this.turnStart = null;
this.invite();
}
else moving = true;
} else x = approach(this.x, this.tx);
const y = approach(this.y, this.ty);
const changed = x !== this.x || y !== this.y;
this.x = x;
this.y = y;
const prevZoom = this.zoom,
prevX = this.fx,
prevY = this.fy;
this.zoom = approach(this.zoom, this.toZ);
this.fx = approach(this.fx, this.toX);
this.fy = approach(this.fy, this.toY);
let performanceFrame = false,
dirty = false;
if (this.live && this.cue) {
const c = this.cue;
const elapsed = clamp(now - c.start, 0, c.duration);
pose(this.renderer, this.key, c.id, elapsed / c.duration);
performanceFrame = true;
if (elapsed >= c.duration) this.cue = null;
else this.wake();
}
if (this.live) {
const previous = this.light;
const goal = this.lightGoal || 0;
this.light =
Math.abs(goal - previous) < 0.003 ? goal : goal + (previous - goal) * Math.exp(-dt / 63);
if (this.light !== goal) this.wake();
this.renderer.strength = this.light;
const fade = (from, to) => {
if (from === to) return to;
dirty = true;
this.wake();
return Math.abs(to - from) < 0.004 ? to : to + (from - to) * Math.exp(-dt / 130);
};
const { glows } = this.renderer;
for (const [i, pin] of this.pins.entries())
if (i < 8) glows[i] = this.dusk ? fade(glows[i], pin.glow || 0) : pin.glow || 0;
this.dusk = fade(this.dusk || 0, this.duskGoal || 0);
this.renderer.dusk = this.dusk;
if (performanceFrame || previous !== this.light) dirty = true;
}
const reframed = this.zoom !== prevZoom || this.fx !== prevX || this.fy !== prevY;
if (this.travel || reframed || changed || (performanceFrame && this.key === 'roles'))
this.paint();
else if (dirty || regrained) this.render();
if (moving) this.wake();
else this.glide = false;
if (!this.frame) {
this.streak = 0;
if (this.live && this.grain()) this.render();
}
}
get maxZoom() {
return this.key === 'garden' ? 2.3 : 1.75;
}
margins(zoom = this.user.zoom) {
return [
Math.min(0.5, this.w / (2 * zoom * this.width)),
Math.min(0.5, this.h / (2 * zoom * this.height)),
];
}
hold(zoom = this.user.zoom) {
const [mx, my] = this.margins(zoom);
this.user.fx = clamp(this.user.fx, mx, 1 - mx);
this.user.fy = clamp(this.user.fy, my, 1 - my);
}
zoomAt(factor, px = this.w / 2, py = this.h * (this.key === 'garden' ? 0.56 : 0.5)) {
if (this.selected || !this.width) return;
this.travel = null;
this.glide = false;
const from = this.user.zoom;
const zoom = clamp(from * factor, 1, this.maxZoom);
if (zoom === from) return;
const [left, top] = this.place(from, this.user.fx, this.user.fy);
const u = (px - left) / (this.width * from),
v = (py - top) / (this.height * from);
this.user.fx = u - (px - this.centerX) / (this.width * zoom);
this.user.fy = v - (py - this.centerY) / (this.height * zoom);
this.user.zoom = zoom;
this.hold(zoom);
if (zoom === 1) {
this.user.fx = this.defaultX();
this.user.fy = this.defaultY();
}
this.sync();
}
zoomBy(steps) {
this.zoomAt(1.32 ** steps);
}
reset() {
this.glide = false;
this.user.x = this.user.y = 0;
this.user.zoom = 1;
this.user.fx = this.defaultX();
this.user.fy = this.defaultY();
this.sync();
}
shift(dx, dy, from) {
const near = clamp((this.user.zoom - 1) / 0.45, 0, 1);
const phone = this.w / this.h < 0.8;
const slide = this.key === 'garden' ? near + (1 - near) * (phone ? 0.15 : 0.34) : phone ? near + (1 - near) * 0.3 : near;
this.user.fx = from.fx - (dx * slide) / (this.user.zoom * this.width);
if (phone) {
const reach = 0.04 + near;
this.user.fx = clamp(this.user.fx, this.defaultX() - reach, this.defaultX() + reach);
}
this.user.fy = from.fy - (dy * near) / (this.user.zoom * this.height);
this.hold();
this.hurry?.();
const reach = clamp(this.w * 0.42, 210, 620) * (1 + 1.1 * near);
this.user.x = soften(from.x - dx / reach);
this.user.y = tiltLimit * soften(from.y + ((dy / this.h) * 2.1) / (1 + 2 * near));
}
pose() {
return {
x: harden(this.user.x),
y: harden(this.user.y / tiltLimit),
fx: this.user.fx,
fy: this.user.fy,
};
}
look(dx, dy) {
this.glide = false;
this.shift(-dx * this.w * 0.09, -dy * this.h * 0.09, this.pose());
this.sync();
}
bindGestures() {
const el = this.el;
let start = null,
pinch = null,
tapped = null;
const fingers = new Map();
const spread = () => {
const [a, b] = [...fingers.values()];
return { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
};
el.addEventListener('contextmenu', (e) => {
if (
this.key === 'garden' &&
e.target.closest('a.hotspot') &&
(e.pointerType === 'touch' || start?.timer)
)
e.preventDefault();
});
el.addEventListener('pointerdown', (e) => {
this.hurry?.();
if (!this.user || !Number.isFinite(e.clientX)) return;
if (e.pointerType === 'touch' && !this.selected) {
fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (fingers.size === 2) {
clearTimeout(start?.timer);
this.onPeek();
start = null;
pinch = spread();
this.dragged = this.ignoreTap = true;
for (const id of fingers.keys()) el.setPointerCapture(id);
return;
}
}
if (!e.isPrimary || e.button !== 0 || this.selected) return;
if (this.turnStart != null) {
this.user.x = this.tx = this.x;
this.turnStart = null;
}
const target = e.target.closest('.hotspot');
if (target && el.hasPointerCapture && !reduceMotion && this.live) {
target.setPointerCapture(e.pointerId);
}
if (this.glide) {
this.glide = false;
this.user.x = this.x;
this.user.y = clamp(this.y, -tiltLimit, tiltLimit);
this.user.fx = this.fx;
this.user.fy = this.fy;
this.sync();
}
start = {
x: e.clientX,
y: e.clientY,
lastX: e.clientX,
lastY: e.clientY,
at: e.timeStamp,
vx: 0,
vy: 0,
pose: this.pose(),
id: e.pointerId,
view: this.user,
};
this.dragged = false;
this.ignoreTap = false;
if (this.key === 'garden' && e.pointerType === 'touch') {
this.onPeek();
if (target?.dataset.link) {
const press = start;
press.timer = setTimeout(() => {
if (start !== press || this.dragged || this.user !== press.view) return;
press.preview = true;
this.onPeek(target.dataset.link);
}, 285);
}
}
});
el.addEventListener('pointermove', (e) => {
if (!this.user || !Number.isFinite(e.clientX)) return;
if (fingers.has(e.pointerId)) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (pinch) {
if (fingers.size < 2 || this.selected) return;
const now = spread();
this.shift(now.x - pinch.x, now.y - pinch.y, this.pose());
this.zoomAt(now.d / pinch.d, now.x, now.y);
this.sync();
pinch = now;
return;
}
if (!start) {
if (this.selected && e.pointerType === 'mouse')
el.classList.toggle('over', Boolean(this.objectAt(e.clientX, e.clientY)));
return;
}
if (e.pointerType === 'mouse' && !e.buttons) return stop(e);
if (start.id !== e.pointerId || this.user !== start.view) return;
const dx = e.clientX - start.x,
dy = e.clientY - start.y;
if (!this.dragged && Math.hypot(dx, dy) < 7) return;
if (!this.dragged) {
clearTimeout(start.timer);
if (this.key === 'garden') this.onPeek();
el.setPointerCapture(e.pointerId);
el.classList.add('dragging');
this.dragged = true;
}
const dt = Math.max(1, e.timeStamp - start.at);
const mix = 1 - Math.exp(-dt / 45);
start.vx += ((e.clientX - start.lastX) / dt - start.vx) * mix;
start.vy += ((e.clientY - start.lastY) / dt - start.vy) * mix;
start.lastX = e.clientX;
start.lastY = e.clientY;
start.at = e.timeStamp;
this.shift(dx, dy, start.pose);
this.sync();
});
const stop = (e) => {
fingers.delete(e.pointerId);
if (pinch) {
if (fingers.size) return;
pinch = null;
this.dragged = false;
this.sync();
return;
}
if (!start || e.pointerId !== start.id) return;
clearTimeout(start.timer);
this.ignoreTap = this.dragged || !!start.preview;
const flick = e.type === 'pointerup' && e.timeStamp - start.at < 70;
if (this.dragged && flick && !reduceMotion && this.user === start.view) {
const reach = 190;
this.shift(
e.clientX - start.x + clamp(start.vx, -3, 3) * reach,
e.clientY - start.y + clamp(start.vy, -3, 3) * reach,
start.pose,
);
this.glide = Math.hypot(start.vx, start.vy) > 0.05;
}
if (!this.dragged && !start.preview && e.type === 'pointerup' && !e.target.closest('.hotspot')) {
const again =
tapped &&
e.timeStamp - tapped.t < 340 &&
Math.hypot(e.clientX - tapped.x, e.clientY - tapped.y) < 30;
tapped = again ? null : { t: e.timeStamp, x: e.clientX, y: e.clientY };
if (again) {
if (this.user.zoom > 1.05) this.reset();
else this.zoomAt(1.75, e.clientX, e.clientY);
}
}
if (this.dragged && this.key === 'garden' && this.toZ === 1) this.perform('breeze');
if (start.preview && this.user === start.view) this.onPeek();
this.dragged = false;
el.classList.remove('dragging');
start = null;
this.sync();
};
el.addEventListener('pointerleave', (e) => {
if (start && !this.dragged) stop(e);
});
this.bindWheel(el);
window.addEventListener('pointerup', stop);
window.addEventListener('pointercancel', stop);
window.addEventListener('keydown', () => (this.ignoreTap = false), true);
el.addEventListener(
'click',
(e) => {
if (e.detail && this.ignoreTap) {
e.preventDefault();
e.stopPropagation();
}
},
true,
);
}
bindWheel(el) {
let push = 0,
last = 0,
armed = false;
el.addEventListener(
'wheel',
(e) => {
e.preventDefault();
const now = performance.now();
const pause = now - last;
last = now;
if (now < this.still) {
this.still = Math.max(this.still, now + 130);
return;
}
if (!this.user || this.selected || this.dragged) return;
if (document.body.matches('.leaving, .arriving')) return;
const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? this.h : 1;
const dx = clamp(e.deltaX * unit, -160, 160),
dy = clamp(e.deltaY * unit, -160, 160);
this.wheeling = now + 180;
if (!e.ctrlKey && (e.shiftKey || Math.abs(dx) > Math.abs(dy) * 1.2)) {
this.glide = false;
this.shift(-(e.shiftKey && !dx ? dy : dx) * 0.8, 0, this.pose());
this.sync();
return;
}
const before = this.user.zoom;
this.zoomAt(Math.exp(-dy * (e.ctrlKey ? 0.011 : 0.0021)), e.clientX, e.clientY);
if (this.user.zoom !== before) {
push = 0;
armed = false;
return;
}
if (pause > 140) armed = true;
if (pause > 1400 || Math.sign(push) === -Math.sign(dy)) push = 0;
if (!armed) return;
push += dy * (e.ctrlKey ? 5 : 1);
const link = e.target.closest('.hotspot[href]');
if (push < -260 && this.key === 'garden' && link) {
push = 0;
armed = false;
link.click();
} else if (e.ctrlKey && push > 260 && this.key !== 'garden') {
push = 0;
armed = false;
location.hash = pages[this.key].parent;
}
},
{ passive: false },
);
}
}
const inks = {
ucla: '#23549a',
kanz: '#076054',
naghris: '#8b3726',
quantum: '#314f91',
kaust: '#00615c',
first: '#a23722',
cooking: '#a03533',
climbing: '#a13817',
plans: '#184d8d',
animation: '#93234e',
};
const storyPaper = '#fcfbf8';
const cuts = {
A: [21, 'M0 26 6.8 .3 14.8 0 21 25.7 14 26.1 13.1 21 7.1 21.1 6.1 26.2ZM8 16.2 12.3 16.1 10.1 6.8Z'],
B: [18, 'M.4 .2 10 0Q17.6 .2 17.2 6.6 17 11 13.6 12.4 18.6 13.8 18.3 19.2 18 26 10 26.1L0 26ZM6.8 5 6.7 10.4Q11.2 10.5 11 7.6 10.9 4.9 6.8 5ZM6.7 15 6.9 21.2Q12 21.3 11.9 18 11.7 14.9 6.7 15Z'],
C: [18, 'M17.6 2 15.8 7.6Q7.2 3.4 7 13 7.1 22.6 16.2 18.8L17.9 24.4Q.2 30.4 0 13 .4 -4 17.6 2Z'],
D: [19, 'M.6 .1 8.3 0Q19 .3 18.8 12.6 18.6 26.6 6.7 26L0 26.2ZM7 5.4 6.8 20.8Q12.4 21 12.1 12.8 12.1 5.1 7 5.4Z'],
E: [15, 'M.1 .3 14.9 0 14.7 5.6 6.8 5.4 6.9 10.7 13.5 10.3 13.5 15.4 6.7 15.5 7 20.3 15.1 20.1 15.3 26 .7 26.2Z'],
F: [15, 'M.2 .2 14.9 0 14.6 5.7 6.9 5.5 6.8 11.2 13.4 11 13.3 16.3 6.8 16.4 6.9 26 0 26.2Z'],
G: [20, 'M18.4 2 16.6 7.4Q7.3 3.6 7.1 13 7.2 22 13.2 20.4L13 16.2 9.8 16.3 9.9 11.4 19.4 11.1 19.5 24.2Q.4 30.6 0 13.2 .3 -4 18.4 2Z'],
H: [19, 'M.3 .1 7 0 6.8 10.6 12.4 10.4 12.1 .5 18.7 .1 19.1 26 12.2 26.2 12.5 16 6.5 16.2 6.7 25.8 0 26Z'],
I: [7, 'M.2 .2 7.1 0 6.8 26 0 26.2Z'],
J: [13, 'M5.8 .2 12.8 0 12.9 17.6Q12.6 28 0 25.6L.9 19.8Q6 21 6 17Z'],
K: [20, 'M.2 .1 7 0 6.8 10 12.2 .2 19.8 0 12.6 12 20.4 26 12.6 26.2 6.8 15.6 6.9 26 0 26.2Z'],
L: [14, 'M.3 0 7 .1 6.7 20.5 14 20 13.6 25.9 .2 26.2Z'],
M: [25, 'M.6 26 2.4 .2 9.4 0 12.8 11.4 16.4 .1 23 .3 25.2 25.9 18.6 26.2 17.8 12 14.8 21.4 10.4 21.2 7.6 12 7 26.2Z'],
N: [20, 'M.2 .2 6.6 0 13.2 13.6 12.9 .3 19.5 0 19.8 26 13.6 26.2 6.6 12.6 6.8 26 0 26.2Z'],
O: [21, 'M10.6-.4Q21.2 .2 20.9 13.2 20.6 26.8 10.2 26.6-.2 26.2 0 12.8 .4-.4 10.6-.4ZM10.5 5.6Q7 5.8 7 13 7 20.6 10.4 20.7 13.9 20.6 13.9 13.1 13.9 5.6 10.5 5.6Z'],
P: [18, 'M.3 .2 9.6 0Q18 .4 17.8 8.8 17.6 17.4 6.8 17.2L6.9 26 0 26.2ZM6.9 5.3 6.8 12.2Q11.6 12.4 11.5 8.7 11.4 5.2 6.9 5.3Z'],
Q: [22, 'M10.6-.4Q21.2 .2 20.9 13.2 20.8 18.6 18.8 21.8L21.8 25.2 17.4 28.8 14.6 25.6Q12.6 26.6 10.2 26.6-.2 26.2 0 12.8 .4-.4 10.6-.4ZM10.5 5.6Q7 5.8 7 13 7 20.6 10.4 20.7 13.9 20.6 13.9 13.1 13.9 5.6 10.5 5.6Z'],
R: [19, 'M1 0 10 .2Q18.6 .1 18.2 8.4 18 14 13.4 15.2L19.4 26 12.5 26.6 7 16.4 6.5 26 0 26.2ZM7 5.2 6.8 12Q12 12 11.9 8.5T7 5.2Z'],
S: [17, 'M16 1.6 14.3 7Q7 3.6 6.9 7.5C6.8 10.3 17 10.7 16.7 18.8Q16.2 30 0 25L1.4 19Q10.4 23.3 10.3 19.1C10.2 16.1-.1 15.3 .6 7.3Q1.4-2.9 16 1.6Z'],
T: [18, 'M0 .3 18.2 0 18 5.8 12.6 5.7 12.4 26 5.6 26.2 5.8 5.8 .2 6Z'],
U: [19, 'M.2 .2 7 0 6.9 17Q7 20.6 9.7 20.6 12.5 20.5 12.4 17L12.3 .2 19.2 0 19.3 17.2Q19 26.8 9.6 26.7 .2 26.5 .1 17Z'],
V: [21, 'M0 .3 7.2 0 10.9 17 14.2 .2 21.2 .1 14.4 26 7 26.2Z'],
W: [29, 'M0 .3 7 0 9.2 15.6 12 3.4 17.6 3.3 20.4 15.4 22.6 .2 29.4 .1 24.6 26 17.8 26.1 14.8 14.2 11.6 26.2 4.9 26Z'],
X: [21, 'M.4 .2 8 0 10.8 6.8 13.8 .1 21 .2 14.4 12.8 21.2 26 13.6 26.2 10.4 18.8 7.2 26 0 26.2 6.8 12.6Z'],
Y: [20, 'M0 .2 7.4 0 10.2 8.4 13.2 .2 20.2 0 13.6 15.8 13.4 26 6.6 26.2 6.8 15.6Z'],
Z: [17, 'M.6 .2 16.8 0 16.6 5.2 8.2 20.4 17 20.2 16.8 26 0 26.2 .2 21.2 8.6 5.8 .8 6Z'],
'-': [10, 'M.2 10.6 9.8 10.3 9.6 15.8 0 16Z'],
'?': [15, 'M.4 2.4Q14.8-3.6 15 7.4 15 12.4 10.2 14.2L10 17.6 4.2 17.8 4 11.4Q8.6 10 8.4 7.4 8 4.4 2.2 7.8ZM3.8 20.2 10.2 20 10.4 26 4 26.2Z'],
};
function layOut(text, tilt = 1) {
let x = 1;
const forms = [];
Array.from(text).forEach((letter, i) => {
if (letter === ' ') {
x += 8;
return;
}
const [w, d] = cuts[letter];
const angle = [-1.3, 1.2, 0.2, -1, 0.5, -0.4, 1.5][i % 7] * tilt;
const y = [1.6, 2, 1.35, 1.9, 1.05, 2][i % 6];
forms.push({ d, at: `translate(${x.toFixed(1)} ${y}) rotate(${angle} ${w / 2} 13)` });
x += w + 1.8;
});
return { width: x, forms };
}
function lettering() {
const { width, forms } = layOut('RASHEED ALHADDAD');
return `<svg class="signature" fill="currentColor" fill-rule="evenodd" aria-hidden="true" viewBox="0 0 ${width} 30">${forms
.map(({ d, at }) => `<path transform="${at}" d="${d}"/>`)
.join('')}</svg>`;
}
const shapeOf = (lines) => {
const width = Math.max(...lines.map((line) => layOut(line.toUpperCase()).width));
return width / (lines.length * 31);
};
function cutTitle(lines) {
const rows = lines.map((line) => layOut(line.toUpperCase()));
const width = Math.max(...rows.map((r) => r.width));
return `<svg class="cut-title" aria-hidden="true" fill="currentColor" fill-rule="evenodd" viewBox="0 0 ${width.toFixed(1)} ${rows.length * 31}" style="--wide:${width.toFixed(0)}">${rows
.map(({ forms }, row) => `<g transform="translate(0 ${row * 31})">${forms.map(({ d, at }) => `<path transform="${at}" d="${d}"/>`).join('')}</g>`)
.join('')}</svg>`;
}
const green = { ground: '#2f5d47', floor: '#214534', ink: '#fff6e4', cut: '#234a38' };
const cedar = { ground: '#a8432a', floor: '#82311d', ink: '#fff6e4', cut: '#9c3a22' };
const timber = { ground: '#7a4527', floor: '#5b311a', ink: '#fff6e4', cut: '#6b371c' };
const worlds = {
rook: timber,
fridge: { ground: '#a9cbb6', floor: '#93bba2', ink: '#17382c', pop: '#c23a24', size: 1.22 },
email: { ground: '#f5cf6b', floor: '#efbf4a', ink: '#3b2408', pop: '#a8361f', size: 0.94 },
phone: { ground: '#f3dfb8', floor: '#e6cb97', ink: '#4a1712', pop: '#c23a24', size: 1.04 },
linkedin: { ground: '#2f62b5', floor: '#2653a0', ink: '#fff4e0', pop: '#ffd05c', size: 0.94 },
resume: { ground: '#a7d7e8', floor: '#8ec7dc', ink: '#143247', pop: '#c23a24', size: 1 },
};
const plainWorld = { ground: '#ece4d2', floor: '#ddd2ba', ink: '#26251f', pop: '#a8361f' };
const worldOf = (id) => worlds[id] || (book.roles.some((r) => r.id === id) ? green : book.about.some((r) => r.id === id) ? cedar : book.projects.some((r) => r.id === id) ? timber : plainWorld);
const paint = (id) => {
const w = worldOf(id);
return `--ground:${w.ground};--floor:${w.floor};--on:${w.ink};--pop:${w.pop || w.ground};--cut:${w.cut || '#a8361f'};--size:${w.size || 1}`;
};
const { rooms, book, cameras, contacts, card } = content;
const escape = (s) =>
String(s)
.replaceAll('&', '&amp;')
.replaceAll('<', '&lt;')
.replaceAll('>', '&gt;')
.replaceAll('"', '&quot;');
const spaces = {
roles: 'The study',
projects: 'The workshop',
about: 'The kitchen',
contact: 'The post office',
};
const hasPage = (item) => Boolean(item.story || item.case);
const moved = { characters: 'fridge', squares: 'fridge', dinner: 'fridge' };
const inKitchen = (key) => key === 'about';
const pages = { garden: { key: 'garden', title: 'Home' } };
for (const [group, items] of Object.entries(book)) {
const key = group;
pages[key] = { key, title: rooms[key], parent: 'garden' };
for (const item of items) {
const direct = inKitchen(key) && hasPage(item);
if (direct) moved[item.id] = 'read-' + item.id;
else pages[item.id] = { key, item, title: item.label, parent: key };
if (hasPage(item))
pages['read-' + item.id] = { key, item, title: item.label, parent: key, reading: true };
}
}
const address = (id) => moved[id] || id;
const storiesIn = (key) => book[key].filter(hasPage);
const textOf = (id) => 'text.html' + (content.twins[id] ? '#' + content.twins[id] : '');
const cvOf = (id) => contacts.resume[1] + (id && id !== 'garden' ? '#' + id : '');
const pdf = (label = 'Résumé PDF', look = '', id = route) => `<a${look} href="${cvOf(id)}">${label}</a>`;
const glimpses = {
roles: 'AI tools, a study site and edge computing research',
projects: book.projects
.slice(0, 2)
.map((item) => item.label + ', ' + item.title.toLowerCase().replace(/ c$/, ' C'))
.join(' and '),
about: 'Cooking, bouldering, floor plans and my to-do list',
contact: 'Email, phone, LinkedIn and my résumé',
};
const tag = (item) => (item.status ? `<b class="tag">${escape(item.status)}</b>` : '');
const find = (id) => book.roles.find((item) => item.id === id);
const [engineering, ...others] = content.groups;
const experience = [
[engineering.name, engineering.roles.map(find)],
['Projects', book.projects],
...others.map((g) => [g.name, g.roles.map(find)]),
];
const homeLinks = Object.entries(rooms).map(([id, label]) => ({ id, label }));
const button = (id, label, svg) =>
'<button type="button" data-command="' +
id +
'" aria-label="' +
label +
'" title="' +
label +
'">' +
icon(svg) +
'</button>';
function shell() {
return `<nav aria-label="Reading options"><a class="skip" href="text.html">Text version</a></nav><span class="type-measure" aria-hidden="true"></span>
<header class="mast">
<div class="identity"><a class="brand" href="#contact" aria-label="Contact, by paper plane">${plane()}</a><div><h1 tabindex="-1"><span class="byline">Rasheed Alhaddad</span>${lettering()}</h1>
<p><span>${escape(content.who)}</span> <span class="builds">${escape(content.builds)}</span></p></div></div>
<a class="leave" href="#garden">${icon('home')}<span>House</span></a>
<h1 class="location" tabindex="-1"></h1>
<nav aria-label="Site">${shortcuts()}
<button class="menu" aria-label="Open menu" aria-expanded="false" aria-controls="directory"><span>Menu</span>${icon('menu')}</button>
</nav>
</header>
<dialog id="directory" aria-labelledby="menu-title"></dialog>
<main id="house">
<section class="space" tabindex="0" aria-label="Miniature house. Arrow keys to look around, plus and minus to zoom, zero to reset."></section>
<div class="veil" aria-hidden="true"></div>
<div class="glimpse" aria-hidden="true"><em></em><span></span></div>
<aside class="paper" aria-label="Object details"></aside>
<div class="foot">
<div class="room-action"></div>
<div class="controls">
${button('reset', 'Reset view', 'reset')}
</div>
</div>
</main>
<div class="page" hidden></div>
<div class="curtain" aria-hidden="true"></div>
<div role="status" class="status"></div>`;
}
const shortcuts = () =>
`<button class="work" data-command="work" aria-haspopup="dialog">View work</button>${pdf('Résumé PDF', ' class="cv"', '')}<a class="version" href="text.html">Text version</a>`;
const links = (key) => (key === 'garden' ? homeLinks : book[key]);
const opened = new Set();
function printFor(id) {
const { slots, columns, rows } = content.prints;
if (Object.hasOwn(rooms, id))
return (
'<i class="view" aria-hidden="true" style="background-image:url(assets/' +
id +
'-peek.webp)"></i>'
);
if (id === 'rook') return `<i aria-hidden="true" class="print cutout" style="background:none">${rookPiece}</i>`;
if (!Object.hasOwn(slots, id)) return icon('book');
const [x, y] = slots[id];
const position = [(x * 100) / (columns - 1), (y * 100) / Math.max(1, rows - 1)]
.map((v) => v + '%')
.join(' ');
return (
'<i aria-hidden="true" class="print ' +
(id === 'garden' ? 'view' : 'cutout') +
'" style="background-size:' +
columns * 100 +
'% ' +
rows * 100 +
'%;background-position:' +
position +
'"></i>'
);
}
const allWork = (look = '') => `<button${look} data-command="work">${icon('roles')}View all work</button>`;
const alsoText = () => `<a href="${textOf(route)}">${icon('book')}Text version</a>`;
function directory(key, objects, shelf = false) {
const working = key === 'roles' || key === 'projects';
if (shelf === 'work' || (shelf && working) || (objects && key === 'roles')) return workGuide(working);
const stories = shelf || (objects && key === 'about');
const entries = stories ? storiesIn('about') : objects ? links(key) : [{ id: 'garden', label: 'House' }, ...homeLinks];
const title = stories ? 'My stories' : objects ? pages[key].title : 'Rooms';
const switcher = objects ? '' : stories ? `<button class="swap" data-command="door">${icon('home')}Rooms</button>` : '';
const contents = entries
.map((e) => {
const note = stories ? e.heading : objects ? (key === 'contact' ? (e.id === 'resume' ? 'One page' : contacts[e.id][0]) : e.title || e.prop) : spaces[e.id] || 'The street';
const dest = stories ? 'read-' + e.id : address(e.id);
const here = route === dest;
const at = objects && e.id === 'resume' ? `"${cvOf(route)}"` : objects && key === 'contact' ? `"${escape(contacts[e.id][1])}"${/^(mailto|tel):/.test(contacts[e.id][1]) ? '' : ' target="_blank" rel="noopener"'}` : `"#${dest}"`;
return `<a data-link="${e.id}" href=${at}${here ? ' aria-current="page"' : ''}>${printFor(e.id)}<span>${escape(objects && e.id === 'resume' ? 'Résumé PDF' : e.label)}${note ? `<small>${escape(note)}${tag(e)}</small>` : ''}</span>${
here
? '<span class="here">Here</span>'
: opened.has(e.id)
? `<span class="seen" role="img" aria-label="Opened" title="Opened">${icon('check')}</span>`
: ''
}</a>`;
})
.join('');
const place = stories ? `<p class="aside-note">${escape(book.about.find((i) => i.id === 'animation').copy)}</p>` : '';
return `<div class="menu-inner${objects ? '' : stories ? ' reading-guide' : ' room-guide'}">
<div class="menu-top"><div><div class="kicker">${escape(objects ? spaces[key] : 'Rasheed Alhaddad')}</div><h2 id="menu-title">${title}</h2></div>${switcher}${button('dismiss', 'Close menu', 'close')}</div>
${place}${contents}
<div class="menu-bottom">
${objects ? (key === 'contact' ? '<a href="' + card + '" download>' + icon('down') + 'Save contact</a>' : '<button data-command="door">' + icon('menu') + 'All rooms</button>') : allWork() + pdf(icon('resume') + 'Résumé PDF') + alsoText()}
</div></div>`;
}
function workGuide(inside) {
return `<div class="menu-inner reading-guide work-guide">
<div class="menu-top"><div><div class="kicker">Rasheed Alhaddad</div><h2 id="menu-title">Work and projects</h2></div>${pdf(icon('resume') + 'Résumé PDF', ' class="swap"')}${button('dismiss', 'Close menu', 'close')}</div>
${experience
.map(
([heading, items]) =>
`<h3 class="shelf-group">${escape(heading)}</h3>` +
items
.map(
(item) =>
`<a data-link="${item.id}" href="#read-${item.id}"${route === 'read-' + item.id ? ' aria-current="page"' : ''}>${printFor(item.id)}<span>${escape(item.label)}<small>${item.year ? `<b>${escape(item.year)}</b> ` : ''}${escape(item.title)}${tag(item)}</small><small class="did">${escape(item.headline)}</small></span></a>`,
)
.join(''),
)
.join('')}
<h3 class="shelf-group">Skills</h3>
<dl class="kit">${content.kit.map(({ use, tools }) => `<div><dt>${escape(use)}</dt><dd>${tools.map(escape).join(', ')}</dd></div>`).join('')}</dl>
<div class="menu-bottom"><button data-command="door">${icon('home')}${inside ? 'Rooms' : 'All rooms'}</button>${alsoText()}</div></div>`;
}
const skills = { software: 'Software', hardware: 'Hardware', leadership: 'Leadership' };
const finder = () =>
`<div class="finder"><ul class="evidence" hidden></ul>
<div class="choices" role="group" aria-label="Show my experience in">${Object.entries(skills)
.map(([id, label]) => `<button type="button" data-command="ask" data-skill="${id}" aria-pressed="false">${label}${icon('close')}</button>`)
.join('')}</div><button type="button" class="every" data-command="work" aria-haspopup="dialog">View all work</button></div>`;
let beenInside = false;
function roomAction(key) {
if (key === 'roles') return finder();
if (key === 'garden') return `${beenInside ? '' : `<p class="invite">${matchMedia('(hover: hover) and (pointer: fine)').matches ? 'Click' : 'Tap'} a window to go inside</p>`}<nav class="quick" aria-label="Shortcuts">${shortcuts()}</nav>`;
if (key === 'projects')
return `<div class="vacant"><p>On my workbench</p>${book.projects.map((item) => `<a href="#${item.id}">${icon('rook')}<span>${escape(item.label)}</span>${tag(item)}</a>`).join('')}</div>`;
if (key === 'contact')
return `<div class="desk"><a class="address" href="${escape(contacts.email[1])}">${escape(contacts.email[0])}</a><button type="button" data-command="copy" data-copy="${escape(contacts.email[0])}">Copy email</button><a href="${escape(contacts.linkedin[1])}" target="_blank" rel="noopener">LinkedIn</a><button type="button" data-command="list" aria-haspopup="dialog">All contact details</button></div>`;
return `<button data-command="list" aria-haspopup="dialog">${icon('grid')} My stories</button>`;
}
function boardPrint({ board: heading, steps, drawing }) {
const board = (step) => `<svg class="print-art" viewBox="0 0 480 480" aria-hidden="true">
${step ? '' : `<defs>
<pattern id="squares" width="204" height="204" patternUnits="userSpaceOnUse">
<rect width="204" height="204" fill="#f1e2c6"/>
<path fill="#6f9279" d="M0 102h102v102H0zM102 0h102v102H102z"/>
</pattern>
<pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
<path stroke="#542807" stroke-width=".85" d="M0 0v5"/>
</pattern>
</defs>`}
<rect width="480" height="480" fill="#5c2f1b"/>
<g transform="translate(44 28)">
<rect width="408" height="408" fill="url(#squares)"/>
<rect width="408" height="408" fill="url(#hatch)" opacity=".32"/>
<rect width="408" height="408" stroke="#3a1c0f" stroke-width="3" fill="none"/>
<g font-size="19" text-anchor="middle" fill="#fff3ce">
<text x="-22" y="58">4</text><text x="-22" y="160">3</text><text x="-22" y="262">2</text><text x="-22" y="364">1</text>
<text y="436" x="51">e</text><text y="436" x="153">f</text><text y="436" x="255">g</text><text y="436" x="357">h</text>
</g>
${step === 1 ? `<path d="M306 204h102v102H306zM306 306h102v102H306z" fill="#ffb147" opacity=".65"/>
<path d="M357 255v102" fill="none" stroke="#aa3516" stroke-width="4" stroke-dasharray="6 7"/>
<g fill="#aa3516"><circle cx="357" cy="255" r="7"/><circle cx="357" cy="357" r="7"/></g>` : ''}
<g fill="#fff9df" stroke="#162f34" stroke-width="4.5" stroke-linejoin="round">
<g transform="translate(51 357)">
<ellipse cx="0" cy="35" rx="36" ry="9" fill="#0d232a" opacity=".37" stroke="none"/>
<path d="M-5-34v-7h10v7h7v7H5v14H-5v-14h-7v-7z"/>
<path d="M-24 17Q-47-13-26-19Q-14-22 0-8Q14-22 26-19Q47-13 24 17L30 33H-30Z"/>
<path d="M-25 15Q0 10 25 15M-27 24Q0 20 27 24M0-8V5" fill="none" stroke-width="3"/>
</g>
<g${step === 1 ? ' transform="translate(0 -102)"' : ''}>
<g transform="translate(357 357)">
<ellipse cx="0" cy="35" rx="36" ry="9" fill="#0d232a" opacity=".37" stroke="none"/>
<path d="M-30-12V-34H-17V-24H-7V-34H7V-24H17V-34H30V-12L20-4V16L30 23V34H-30V23L-20 16V-4Z"/>
<path d="M-29-12H29M-20-4H20M-20 16H20M-30 23H30" fill="none" stroke-width="3"/>
</g>
</g>
</g>
</g>
</svg>`;
return `<h2 class="shared">${escape(heading)}</h2><ol class="boards">${steps
.map(([move, state], step) => `<li class="${step ? 'without' : 'with'}">${board(step)}<div><h3>${escape(move)}</h3><p>${escape(state)}</p></div></li>`)
.join('')}</ol><p class="source">${escape(drawing)}</p>`;
}
const men = {
p: '<circle cy="-9" r="9"/><path d="M-6-1H6L10 17H-10Z"/><path d="M-15 17H15V25H-15Z"/>',
r: '<path d="M-16-20H-9V-14H-4V-20H4V-14H9V-20H16V-8L11-4V13L16 17V25H-16V17L-11 13V-4L-16-8Z"/>',
n: '<path d="M-14 25V18Q-12 6-1 0L-10 4-17-2-6-17-4-24 3-18Q17-12 15 10L15 25Z"/>',
b: '<circle cy="-22" r="4"/><path d="M0-18Q13-6 7 6H-7Q-13-6 0-18Z"/><path d="M-6 8H6L9 17H-9ZM-15 17H15V25H-15Z"/>',
q: '<path d="M-18-14-9-3-6-20 0-5 6-20 9-3 18-14 12 12H-12Z"/><path d="M-12 14H12L15 25H-15Z"/>',
k: '<path d="M-2.500-25H2.500V-20H7V-15H2.500V-9H-2.500V-15H-7V-20H-2.500Z"/><path d="M0-7Q9-16 16-8 19 0 11 11H-11Q-19 0-16-8-9-16 0-7ZM-12 13H12L15 25H-15Z"/>',
};
const position = (board) =>
`<svg class="position" viewBox="0 0 520 520" role="img" aria-label="The board after both games. White has a king on e1 and a rook on h1, with nothing between them."><rect width="520" height="520" fill="#5c2f1b"/><g transform="translate(28 12)"><rect width="480" height="480" fill="#f1e2c6"/><path fill="#6f9279" d="${Array.from({ length: 32 }, (_, i) => `M${((i % 4) * 2 + (i >> 2 & 1 ^ 1)) * 60} ${(i >> 2) * 60}h60v60h-60z`).join('')}"/><path d="M240 420h60v60h-60zM420 420h60v60h-60z" fill="#ffb147" opacity=".7"/>${[...board]
.map((c, i) => (c === '.' ? '' : `<g transform="translate(${(i % 8) * 60 + 30} ${(i >> 3) * 60 + 31})" class="${c < 'a' ? 'white' : 'black'}">${men[c.toLowerCase()]}</g>`))
.join('')}<g font-size="17" text-anchor="middle" fill="#fff3ce">${[...'abcdefgh'].map((f, i) => `<text x="${i * 60 + 30}" y="500">${f}</text><text x="-14" y="${i * 60 + 36}">${8 - i}</text>`).join('')}</g></g></svg>`;
const evidence = ({ evidence: { title, intro, games } }) =>
`<section class="answers"><div><h2>${escape(title)}</h2><p>${escape(intro)}</p><ol>${games.map((g) => `<li${content.engine[g.id].castle ? '' : ' class="no"'}><h3>${escape(g.how)}</h3><p class="moves">${escape(g.moves).replace(/(\d+\.) (\S+)( \S+)?/g, '<span class="whole">$&</span>')}</p><p class="said">${escape(g.answer)}</p></li>`).join('')}</ol></div><figure class="outcome">${position(content.engine[games[0].id].board)}<figcaption>The first two games both end&nbsp;here.</figcaption></figure></section>`;
const peeks = {
ucla: () =>
'<rect x="8" y="42" width="164" height="90" rx="5" fill="var(--on)"/><path d="M90 42V132M8 66H32V108H8M172 66H148V108H172" stroke="var(--ground)" stroke-width="5" fill="none"/><circle cx="90" cy="87" r="15" stroke="var(--ground)" stroke-width="5" fill="var(--on)"/><rect x="42" y="6" width="96" height="24" rx="4" fill="var(--on)"/><g fill="var(--pop)"><circle cx="52" cy="87" r="8.5"/><circle cx="128" cy="87" r="8.5"/><circle cx="160" cy="18" r="8.5"/></g>',
kanz: () =>
[
[62, 1],
[104, 2],
[160, 3],
]
.map(
([w, lines], i) =>
`<g transform="translate(8 ${[8, 42, 90][i]})"><rect width="${w}" height="${lines * 13 + 13}" rx="9" fill="var(${i === 2 ? '--pop' : '--on'})"/><path d="${Array.from({ length: lines }, (_, n) => `M11 ${13 + n * 13}H${w - (n === lines - 1 ? 26 : 11)}`).join('')}" stroke="var(--ground)" stroke-width="5" stroke-linecap="round"/></g>`,
)
.join(''),
naghris: () =>
`<rect x="6" y="16" width="122" height="86" rx="8" fill="var(--on)"/><rect x="13" y="23" width="108" height="72" rx="3" fill="var(--pop)"/><path d="M22 36H46M22 50H46M22 64H46M60 36H110M60 50H98" stroke="var(--on)" stroke-width="6" stroke-linecap="round"/><path d="M-2 102H136L144 112H-10Z" fill="var(--on)" transform="translate(8 0)"/><rect x="126" y="52" width="46" height="84" rx="9" fill="var(--on)"/><rect x="131" y="59" width="36" height="66" rx="3" fill="var(--pop)"/><path d="M138 70H160M138 84H160M138 98H152" stroke="var(--on)" stroke-width="5" stroke-linecap="round"/>`,
quantum: () =>
`<path d="M34 12H150V22L54 112V124H34ZM54 32V84L110 32Z" fill="var(--on)" fill-rule="evenodd"/><path d="${[1, 2, 3, 4, 5, 6].map((i) => `M34 ${12 + i * 16}H${Math.min(150, 158 - i * 16)}`).join('')}" stroke="var(--ground)" stroke-width="3"/><path d="M14 128H166" stroke="var(--pop)" stroke-width="8" stroke-linecap="round"/>`,
kaust: () =>
`<path d="M52 44V96M128 44V96" stroke="var(--on)" stroke-width="5"/><rect x="22" y="10" width="136" height="36" rx="6" fill="var(--on)"/>${[18, 94].map((x) => `<rect x="${x}" y="82" width="68" height="46" rx="6" fill="var(--on)"/><rect x="${x + 11}" y="103" width="46" height="14" rx="3" fill="var(--pop)"/>`).join('')}`,
first: () =>
`<path d="M112 26V-6L140 4 112 14" fill="var(--pop)" stroke="var(--on)" stroke-width="5" stroke-linejoin="round"/><g fill="var(--on)"><rect x="22" y="38" width="30" height="90" rx="9"/><rect x="128" y="38" width="30" height="90" rx="9"/><rect x="58" y="24" width="64" height="62" rx="6"/></g><path d="M24 48h26M24 60h26M24 72h26M24 84h26M24 96h26M24 108h26M24 120h26M130 48h26M130 60h26M130 72h26M130 84h26M130 96h26M130 108h26M130 120h26" stroke="var(--ground)" stroke-width="3"/><rect x="67" y="33" width="46" height="28" rx="2" fill="var(--ground)"/><path d="M74 57V50M82 57V44M90 57V39M98 57V46M106 57V52" stroke="var(--on)" stroke-width="5"/><path d="M81 74H99M90 68V80" stroke="var(--ground)" stroke-width="5"/><rect x="52" y="92" width="76" height="16" fill="var(--pop)"/><path d="M66 108V134M114 108V134" stroke="var(--on)" stroke-width="9" stroke-linecap="round"/>`,
rook: () =>
`<rect x="50" y="-14" width="80" height="80" fill="var(--on)" opacity=".28"/><rect x="50" y="66" width="80" height="80" fill="var(--on)" opacity=".85"/><g transform="translate(90 26) scale(.5)" fill="none" stroke="var(--on)" stroke-width="6" stroke-dasharray="9 9" stroke-linejoin="round"><path d="${rookShape}"/></g><path d="M58 98C34 80 34 42 56 24M46 25 57 23 57 35" fill="none" stroke="var(--pop)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(90 106) scale(.56)"><path d="${rookShape}" fill="#fff6e0" stroke="#2c140b" stroke-width="6" stroke-linejoin="round"/></g>`,
};
const rookShape = 'M-34-20V-56H-18V-44H-8V-56H8V-44H18V-56H34V-20L22-8V22L36 34V50H-36V34L-22 22V-8Z';
const rookPiece =
'<svg class="piece" viewBox="-60 -66 120 130" aria-hidden="true"><ellipse cy="50" rx="46" ry="10" fill="#0004"/><path d="M-34-20V-56H-18V-44H-8V-56H8V-44H18V-56H34V-20L22-8V22L36 34V50H-36V34L-22 22V-8Z" fill="#fff6e0" stroke="#2c140b" stroke-width="5" stroke-linejoin="round"/><path d="M-33-20H33M-22-8H22M-22 22H22M-35 34H35" stroke="#2c140b" stroke-width="3.4"/></svg>';
const portrait = (id) => `<img class="prop" src="assets/${id}-object.webp" alt="" draggable="false">`;
const paperPdf =
'<svg class="sheet" viewBox="0 0 128 172" aria-hidden="true"><path fill="#fffdf8" d="M0 4Q0 0 4 0H98L128 30V172H0Z"/><path fill="#d9d3c4" d="M98 0V26Q98 30 102 30H128Z"/><g fill="#23221f"><text x="14" y="36" font-size="19" font-weight="720">Rasheed</text><text x="14" y="57" font-size="19" font-weight="720">Alhaddad</text></g><rect x="14" y="72" width="54" height="27" rx="4" fill="#c23a24"/><text x="41" y="92" font-size="18" font-weight="740" text-anchor="middle" fill="#fffdf8">PDF</text><path stroke="#23221f" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" d="M16 118H110M16 134H102M16 150H110"/></svg>';
const clock = (timeZone) => new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone });
function contactCard(id) {
const [value, url, action] = contacts[id];
const outside = id === 'linkedin' ? ' target="_blank" rel="noopener"' : '';
const line = {
email: 'Say hello, or tell me about a role or project.',
phone: `Right now it’s ${clock('America/Los_Angeles')} in Los Angeles and ${clock('Asia/Riyadh')} in Jeddah.`,
linkedin: 'See my work history or connect with\u00a0me.',
resume: 'My résumé on one page, as a PDF.',
}[id];
return {
role: id === 'resume' ? '' : `<p class="role address">${escape(value)}</p>`,
copy: line,
button: `<a class="primary" href="${id === 'resume' ? cvOf(id) : escape(url)}"${outside}>${action}</a>`,
more: `<div class="extras">${
id === 'resume'
? `<a href="${escape(content.pdf)}" download>Download</a>`
: `<button type="button" data-command="copy" data-copy="${escape(id === 'linkedin' ? url : value)}">Copy${id === 'email' ? ' email' : ''}</button><a href="${card}" download>Save contact</a>`
}</div>`,
};
}
function todoList({ todo }) {
return `<ul class="todo">${todo
.map(({ text, done, link }) => {
const words = `<span>${escape(text)}</span>`;
return `<li${done ? ' class="done"' : ''}><i role="img" aria-label="${done ? 'Done' : 'Not done yet'}"></i>${link ? `<a href="#${link}">${words}</a>` : words}</li>`;
})
.join('')}</ul>`;
}
function summary({ item, key }) {
const { id, label, title, year, copy, hook, button } = item;
const contact = key === 'contact';
const note = Boolean(item.todo);
const view = contact
? contactCard(id)
: {
role: title ? `<p class="role">${escape(title)}${year ? ', ' + escape(year) : ''}${tag(item)}</p>` : '',
copy: hook || copy,
button: hasPage(item) ? `<a class="primary" href="#read-${id}">${escape(button || 'Read more')}</a>` : '',
more: note ? todoList(item) : '',
};
const drawn = peeks[id];
const art = drawn
? `<svg class="peekaboo" viewBox="0 0 180 140" aria-hidden="true">${drawn()}</svg>`
: contact
? `${id === 'resume' ? paperPdf : ''}${portrait(id)}`
: seen(item)
? `<img class="custom" src="${seen(item)}" alt="">`
: '';
return `<div class="summary card${note ? ' list' : ''}" data-id="${id}" data-theme="${key}" style="${paint(id)}">
${note ? '' : `<div class="card-window${drawn ? ' drawn' : ''}" aria-hidden="true">${art}</div>`}
<a class="crumb" aria-label="Close preview" title="Close preview" href="#${key}">${icon('close')}</a>
<div class="card-words">
<h1 tabindex="-1">${escape(label)}</h1>
${view.role}
${note ? '' : `<p>${escape(view.copy || '')}</p>`}
${note ? view.more : ''}
${view.button}
${note ? '' : view.more}
</div>
</div>`;
}
function nextStory(item, key) {
const stories = storiesIn(key);
return stories.length > 1 ? stories[(stories.indexOf(item) + 1) % stories.length] : null;
}
const titleOf = (item) =>
item.cut ||
item.label.split(' ').reduce((lines, word) => {
const longer = lines.length ? lines.at(-1) + ' ' + word : word;
return lines.length && longer.length <= 13 ? [...lines.slice(0, -1), longer] : [...lines, word];
}, []);
const canCut = (item) =>
titleOf(item).length <= 3 &&
titleOf(item).every((line) => Array.from(line.toUpperCase()).every((c) => c === ' ' || cuts[c]));
const bar = (key, parent) => `<header class="bar">
<a class="return" href="#${history.state?.listed ? history.state.from : parent}">${icon('close')}<span>Back<i> to ${history.state?.listed ? 'all work' : rooms[key]}</i></span></a>
<a class="home-link" href="#garden" aria-label="Rasheed Alhaddad, home">${lettering()}</a>
<button type="button" class="story-menu" data-command="shelf" aria-haspopup="dialog">${icon('menu')}<span>Menu</span></button>
</header>`;
const heroTitle = (item) =>
`<h1 tabindex="-1" class="title"><span class="byline">${escape(item.headline || item.label)}</span>${canCut(item) ? cutTitle(titleOf(item)) : `<span class="typed" aria-hidden="true">${escape(item.headline || item.label)}</span>`}</h1>`;
const wording = ({ story }) =>
`<div class="words">${story.map((p) => (Array.isArray(p) ? `<div><h3>${escape(p[0])}</h3><p>${escape(p[1])}</p></div>` : `<p>${whole(p)}</p>`)).join('')}</div>`;
const seen = ({ id, model, image }) => (model ? `assets/${id}-view.webp` : image ? 'assets/' + escape(image) : '');
function recipe({ item, key, parent }) {
const { id, label, heading, copy } = item;
const others = storiesIn(key).filter((other) => other !== item);
return `<main class="story kitchen" data-story="${id}" style="${paint(id)}">
${seen(item) ? `<picture class="scene snap" data-open><source media="(max-aspect-ratio: 1/1)" srcset="assets/${id}-view-phone.webp"><img src="${seen(item)}" alt="" fetchpriority="high" draggable="false"></picture>` : ''}
${bar(key, parent)}
<article class="recipe">
<div>${heroTitle(item)}
<p class="intro">${whole(copy)}</p></div>
<div><h2>${escape(heading || label)}</h2>
${wording(item)}
${others.length ? `<nav aria-label="Also in the kitchen"><h2>Also in the kitchen</h2>${others.map((other) => `<a href="#read-${other.id}" data-turn="1">${escape(other.label)}</a>`).join('')}</nav>` : ''}</div>
</article>
</main>`;
}
const onward = (next) => `<a class="onward" href="#read-${next.id}" data-turn="1" style="${paint(next.id)}"><small>Next</small><span>${escape(next.headline || next.label)}</span></a>`;
const reach = () => `<p class="reach">${pdf()}<a href="${escape(contacts.email[1])}">Email me</a><a class="plainly" href="${textOf(route)}">Text version</a></p>`;
const exhibits = { rook: boardPrint };
function article(page) {
if (inKitchen(page.key)) return recipe(page);
const { item, key, parent } = page;
const next = nextStory(item, key);
if (item.case) return study(page, next);
const { id, label, title, own, decision, stage, status, aside, code } = item;
return `<main class="story front" data-story="${id}" style="${paint(id)}">
${bar(key, parent)}
<section class="sign">
<div><p class="employer"><b>${escape(label)}</b> ${escape(title)}${tag(item)}</p>${heroTitle(item)}</div>
<p class="intro">${escape(own)}</p>
</section>
${exhibits[id] ? `<section class="exhibit" data-open>${exhibits[id](item)}</section>` : ''}
<div class="beam"></div>
<section class="writing">
<div class="how">${aside ? `<h2>${escape(aside)}</h2>` : ''}<p>${escape(decision)}</p>${code ? `<pre><code>${escape(code)}</code></pre>` : ''}</div>
${wording({ story: item.story || item.lines || [] })}
${item.evidence ? evidence(item) : ''}
${stage ? `<p class="stage"><b>${escape(status)}</b> ${escape(stage)}</p>` : ''}
${reach()}
</section>
${next ? `<div class="beam"></div>${onward(next)}` : ''}
</main>`;
}
const coats = {
kanz: ['#a8cadf', '#16202a', '#8ab7d3', '#1f5674'],
naghris: ['#eec06a', '#2a1b08', '#e4a944', '#7a5210'],
kaust: ['#a9ccb2', '#12261b', '#8dbd9a', '#2b5f3f'],
ucla: ['#eda78c', '#2c120a', '#e38d6f', '#8e3a1f'],
quantum: ['#24466a', '#fff4dc', '#19365a', '#24466a'],
first: ['#2c5a45', '#fff4dc', '#1f4836', '#2c5a45'],
};
const coat = (id) => {
const [paint, ink, well, mark] = coats[id] || ['#e3d3b6', '#26190f', '#d6c19b', '#6b371c'];
return `--paint:${paint};--well:${well};--text:${ink};--mark:${mark};--ground:${mark};--floor:${mark};--on:#fffaf0`;
};
const whole = (text) => escape(text).replace(/\w+-\w+|Orange Pi/g, '<span class="whole">$&</span>');
const drawing = (name, body) => `<figure class="fig fig-${name}">${body}</figure>`;
const rows = (list) => `<dl>${list.map(([name, what]) => `<div><dt>${escape(name)}</dt><dd>${whole(what)}</dd></div>`).join('')}</dl>`;
/* Kanz. The count is one colour on both sheets. The claim only stands on one.
Under them, where in the run of things that check sat. */
const claim = ({ look }) => {
const [[, record], [, draft], ...found] = look.rows;
return drawing(
'claim',
`<ol class="sheets"><li><h3>${escape(look.rows[0][0])}</h3><p>${escape(record).replace(/1 candidate/, '<mark>$&</mark>')}</p></li>
<li><h3>${escape(look.rows[1][0])}</h3><p>${escape(draft).replace(/1 candidate/, '<mark>$&</mark>').replace('started a new job', '<mark class="wrong">$&</mark>')}</p></li></ol>
${rows(found)}`,
);
};
const flow = ({ flow: { head, steps, key } }) =>
`<h2>${escape(head)}</h2><ol class="flow">${steps.map(([name, what]) => `<li${name === key ? ' class="key"' : ''}><b>${escape(name)}</b> <span>${escape(what)}</span></li>`).join('')}</ol>`;
const places = ['Website', 'X', 'LinkedIn'];
const traced = (text) =>
escape(text)
.replace(/^(.*?)(15 interviews|Fifteen interviews)/, '$1<mark>$2</mark>')
.replace(/3 cities/, '<mark class="where whole">$&</mark>')
.replace(/Riyadh, Jeddah, and Dubai/, '<mark class="where">$&</mark>');
const posts = ({ drafts }) => `<ol class="slips">${places.map((name, i) => `<li><h3>${name}</h3><p>${traced(drafts[i])}</p></li>`).join('')}</ol>`;
/* Naghris. One lesson, highlighted wherever it turns up. */
const lessons = ['Linear equations', 'Systems of equations', 'Practice questions'];
const lessonList = `<b>SAT, Math</b>${lessons.map((l, i) => `<i class="row${i ? '' : ' new'}">${l}</i>`).join('')}`;
const screens = () =>
drawing(
'screens',
`<ol><li><p class="does"><b>A contributor adds it</b> Signed in with Firebase Authentication</p><div class="screen"><b>New lesson</b><i>Exam: SAT</i><i>Subject: Math</i><i class="row new">Linear equations</i></div></li>
<li><p class="does"><b>SAT, Math, Linear equations</b> Filed in Firebase by exam, subject and lesson</p><div class="screen tree"><b>SAT</b><i class="in">Math</i><i class="in two row new">Linear equations</i></div></li>
<li><p class="does"><b>A student opens it</b> On a laptop or a phone</p><div class="screen phone">${lessonList}</div></li></ol>`,
);
/* KAUST. What changed, what was held still, and what was written down. No
results: the paper is unpublished. How averaging works is a detail, since it
isn't what I built. */
const table = ({ case: work }) =>
drawing('table', `<dl>${work.parts.map(([name, what]) => `<div${name === work.key ? ' class="key"' : ''}><dt>${escape(name)}</dt><dd>${whole(what)}</dd></div>`).join('')}</dl>`);
const loop = () =>
drawing(
'loop',
`<div class="node"><b>Shared model</b><span>Averages the updates (FedAvg)</span></div>
<ul>${['LattePanda', 'Orange Pi'].map((name) => `<li><p class="trip"><span>Model out</span><span>Update back</span></p><div class="node"><b>${name}</b><span>Trains on its own data</span></div></li>`).join('')}</ul>`,
);
/* SASA. A hall seen from above, before anyone arrives. Never one event's
details: each mark is one of the three things that have to be decided. */
const court = (x, y) =>
`<g transform="translate(${x} ${y})"><path class="floor" d="M0 0H190V116H0Z"/><path d="M95 0V116M0 34H26V82H0M190 34H164V82H190"/><circle cx="95" cy="58" r="18"/></g>`;
const hall = `<svg viewBox="0 0 640 392" role="img" aria-label="A hall drawn from above: two courts, a table of supplies, three volunteers, and the way players walk from the door past both courts.">
<path class="wall" d="M270 384H8V8H632V384H356"/>
<path class="way" d="M313 372V250Q313 210 268 210H250M313 250Q313 210 358 210H390"/>
${court(40, 152)}${court(410, 152)}
<path class="table" d="M214 40H426V92H214Z"/><path class="crate" d="M230 50H272V82H230ZM284 50H326V82H284Z"/><circle class="crate" cx="350" cy="66" r="11"/><circle class="crate" cx="377" cy="66" r="11"/><circle class="crate" cx="404" cy="66" r="11"/>
<g class="post"><circle cx="135" cy="298" r="11"/><circle cx="505" cy="298" r="11"/><circle cx="252" cy="348" r="11"/></g></svg>`;
const keys = [
'<path class="floor" d="M2 5H34V27H2Z"/><path d="M18 5V27"/>',
'<path class="crate" d="M5 6H31V26H5Z"/>',
'<g class="post"><circle cx="18" cy="16" r="9"/></g>',
];
const plan = ({ case: work }) =>
drawing('plan', `${hall}<ul>${work.plan.map(([name, what], i) => `<li><svg viewBox="0 0 36 32" aria-hidden="true">${keys[i]}</svg><h3>${escape(name)}</h3><p>${escape(what)}</p></li>`).join('')}</ul>`);
/* Quantum Labs. A shelf bracket, printed from the bottom up in layers. */
const layers = (shape, id) =>
`<defs><clipPath id="${id}"><path d="${shape}" clip-rule="evenodd"/></clipPath></defs><g clip-path="url(#${id})">${Array.from({ length: 27 }, (_, i) => `<path class="layer" d="M0 ${34 + i * 8}H300"/>`).join('')}</g><path class="edge" d="${shape}"/>`;
const plate = '<path class="bed" d="M27 241H275"/><text x="275" y="262" text-anchor="end">Build plate</text><path class="up" d="M22 232V120M16 131 22 119 28 131"/><text transform="translate(14 232) rotate(-90)">Printed upward</text>';
const asked = ([, print, hold]) => `<dl><div><dt>Will it print?</dt><dd>${escape(print)}</dd></div><div><dt>Will it hold?</dt><dd>${escape(hold)}</dd></div></dl>`;
const bracket = ({ case: work }) =>
drawing(
'bracket',
`<ol><li><h3>${escape(work.fixes[0][0])}</h3><svg viewBox="-4 24 284 244" role="img" aria-label="A bracket shaped like an upside-down L. The arm hangs over empty space.">${layers('M40 30H262V66H78V240H40Z', 'arm')}<path class="bad" d="M96 66H262M78 66 67 60 70 49 55 41"/>${plate}</svg>
${asked(work.fixes[0])}</li>
<li><h3>${escape(work.fixes[1][0])}</h3><svg viewBox="-4 24 284 244" role="img" aria-label="The same bracket with an open, slanted brace under the arm.">${layers('M40 30H262V42L78 214V240H40ZM78 62V176L200 62Z', 'brace')}${plate}</svg>
${asked(work.fixes[1])}</li></ol>`,
);
/* FIRST. The result is one sentence, so the title says it, beside the robot from the study. */
const robot = () => drawing('robot', '<div role="img" aria-label="A small toy robot with tracks, a screen and a red flag"></div>');
const explained = { kanz: claim, naghris: screens, kaust: table, ucla: plan, quantum: bracket, first: robot };
const further = { kanz: posts, kaust: loop };
function study({ item, key, parent }, next) {
const { id, title, label, where, period, tools, headline, own, decision, lines = [], case: work } = item;
const { turn, detail } = work;
const others = lines.slice(turn || work.flow ? 0 : 1).filter(([head]) => !work.covers?.includes(head));
return `<main class="story case" data-story="${id}" style="${coat(id)}">
${bar(key, parent)}
<section class="opening">
<div class="heading"><p class="employer"><b>${escape(label)}</b> ${escape(title)}${tag(item)}</p>
<h1 tabindex="-1" class="title">${whole(headline)}</h1></div>
<div class="did"><p>${whole(own)}</p><p>${whole(decision)}</p>
<p class="facts">${escape(where)}<br>${escape(period)}${tools ? `<br>${escape(tools)}` : ''}</p></div>
</section>
<section class="proof${id === 'first' ? ' told' : ''}" data-open>
<header><h2>${escape(work.show)}</h2><p>${escape(work.label)}</p></header>
${explained[id](item)}
</section>
<section class="notes${others.length === 1 ? ' pair' : ''}">
<div class="turn">${work.flow ? flow(work) : `<h2>${escape(turn?.head || lines[0][0])}</h2>${(turn?.text || [lines[0][1]]).map((t) => `<p>${escape(t)}</p>`).join('')}`}</div>
${others
.map(([head, line]) => `<div><h3>${escape(head)}</h3><p>${whole(line)}</p></div>`)
.join('')}
${work.note ? `<p class="note">${escape(work.note)}</p>` : ''}
${detail ? `<details class="aside"><summary>${icon('plus')}${escape(detail.title)}</summary><div>${further[id](detail)}<p>${escape(detail.note)}</p></div></details>` : ''}
</section>
<section class="after">${reach()}
${next ? `<a class="next-role" href="#read-${next.id}" data-turn="1" style="${coat(next.id)}"><span><small>Next, ${escape(next.label)}</small>${escape(next.headline)}</span>${next.model ? `<img src="assets/${next.id}-object.webp" alt="" loading="lazy" width="1024" height="1024">` : ''}</a>` : ''}
</section>
</main>`;
}
document.body.className = 'enhanced';
const onPaper = document.createElement('div');
onPaper.className = 'on-paper';
onPaper.append(...document.body.childNodes);
document.body.innerHTML = shell();
window.addEventListener('beforeprint', () => !current?.reading && document.body.append(onPaper));
window.addEventListener('afterprint', () => onPaper.remove());
function checkFont() {
document.body.classList.toggle('large-type', $('.type-measure').offsetWidth >= 22);
}
checkFont();
new ResizeObserver(checkFont).observe($('.type-measure'));
const stage = new Stage($('.space'));
const sheet = $('.paper'),
page = $('.page'),
dialog = $('dialog');
const visits = new Map();
let visit,
storyPosition = 0;
const bookmarks = new Map(),
scrollTopFor = new Map();
let current = null,
route = null,
transition = 0,
highlight = null;
let viaPlane = false;
let requestedTurn = null,
pageTurn = null;
const focusFor = new Map();
window.addEventListener(
'scroll',
() => {
if (current?.reading && location.hash === '#' + route) storyPosition = scrollY;
},
{ passive: true },
);
function mark(id) {
if (highlight === id) return;
highlight = id;
const preview = current?.key === 'garden' && Object.hasOwn(glimpses, id);
stage.el.classList.toggle('peeking', preview);
if (preview) {
stage.fetchPreviews();
if (!mark.ready?.has(id) && !navigator.connection?.saveData) {
(mark.ready ??= new Map()).set(id, Object.assign(new Image(), { src: 'assets/' + photoFile(assetKey(id) + '-small') }));
}
$('.glimpse em').textContent = rooms[id];
$('.glimpse span').textContent = glimpses[id];
}
if (!current?.reading && !dialog.open) stage.attend(current?.item?.id || id);
document.querySelectorAll('.lit').forEach((el) => el.classList.remove('lit'));
if (!id) return;
stage.perform(id);
for (const el of document.querySelectorAll('[data-link]')) {
if (el.dataset.link === id) el.classList.add('lit');
}
}
function observeLink(e) {
const pin = e.target.closest('.hotspot');
if (
pin &&
current?.key === 'garden' &&
(e.pointerType === 'touch' || (e.type === 'focusin' && !pin.matches(':focus-visible')))
)
return;
mark(pin?.dataset.link);
}
stage.onPeek = mark;
window.addEventListener('pointerover', observeLink);
window.addEventListener('focusin', observeLink);
document.addEventListener('pointerleave', (e) => {
if (e.pointerType !== 'touch') mark();
});
window.addEventListener('blur', () => mark());
document.addEventListener('focusout', () => mark());
stage.updateTools = () => {
const button = $('[data-command="reset"]');
if (!stage.moved && button === document.activeElement) stage.el.focus({ preventScroll: true });
button.classList.toggle('needed', stage.moved);
button.inert = !stage.moved;
};
function notice(text) {
const el = $('.status');
el.textContent = text;
clearTimeout(notice.timer);
notice.timer = setTimeout(() => (el.textContent = ''), 1850);
}
let skill = null;
function ask(next) {
skill = next;
const on = current?.key === 'roles' && !current.item && skill;
const proof = on ? book.roles.filter((item) => item.proof?.[skill]) : [];
for (const b of document.querySelectorAll('[data-skill]')) {
const chosen = b.dataset.skill === on;
b.classList.toggle('on', chosen);
chosen ? b.removeAttribute('aria-pressed') : b.setAttribute('aria-pressed', 'false');
chosen ? b.setAttribute('aria-label', `Clear ${skills[on]} filter`) : b.removeAttribute('aria-label');
}
const list = $('.evidence');
if (list) {
list.hidden = !on;
list.innerHTML = proof.map((item) => `<li><a href="#${item.id}"><b>${escape(item.sign)}</b> ${escape(item.proof[skill])}</a></li>`).join('');
}
stage.show(on ? new Map(proof.map((item) => [item.id, [item.sign, item.proof[skill]]])) : null);
}
function openMenu(show, objects = false, stories = false, back = null) {
if (show) {
dialog.classList.add('directory');
dialog.innerHTML = directory(current.key, objects, stories);
if (!dialog.open) dialog.showModal();
dialog.scrollTop = back?.top ?? 0;
const row = back && dialog.querySelector(`[data-link="${back.link}"]`);
(row || dialog.querySelector('[data-command="dismiss"]')).focus({ preventScroll: true });
}
if (!show && dialog.open) dialog.close();
$('.menu').setAttribute('aria-expanded', String(show));
}
dialog.addEventListener('close', () => openMenu(false));
dialog.addEventListener('pointerdown', () => {
const sliding = dialog.getAnimations().filter((a) => a.playState === 'running');
if (!sliding.length) return;
const go = () => sliding.forEach((a) => a.play());
sliding.forEach((a) => a.pause());
window.addEventListener('pointerup', go, { once: true });
window.addEventListener('pointercancel', go, { once: true });
});
let listed = false,
relist = false,
entry = null;
function step(id) {
const fresh = !history.state;
if (fresh) history.replaceState({ from: entry, listed }, '');
const shelf = fresh ? null : history.state.shelf || (relist && { top: 0, link: route?.replace(/^read-/, '') });
entry = id;
listed = relist = rising = false;
return shelf;
}
const forget = () => history.state?.shelf && history.replaceState({ ...history.state, shelf: null }, '');
dialog.addEventListener('cancel', forget);
addEventListener('pageshow', (e) => { if (e.persisted && history.state?.shelf && !dialog.open) openMenu(true, false, 'work', history.state.shelf); });
let rising = false;
function up(to) {
if (rising) return;
if (history.state?.from !== to) return void (location.hash = to);
rising = true;
setTimeout(() => (rising = false), 600);
history.back();
}
const offNote = (el) => current?.reading && !!el.closest?.('.kitchen') && !el.closest('.recipe');
let pressedOff = false,
pressedAt = null;
document.addEventListener(
'pointerdown',
(e) => {
pressedOff = offNote(e.target);
pressedAt = e;
},
true,
);
document.addEventListener('dragend', () => (pressedAt = null), true);
const pulled = (e) => e.detail && pressedAt && Math.hypot(e.clientX - pressedAt.clientX, e.clientY - pressedAt.clientY) > 8;
document.addEventListener('click', async (e) => {
const node = e.target.closest('button,a');
viaPlane = !!node?.matches('.brand');
requestedTurn =
node?.dataset.turn && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey
? { to: node.hash, direction: Number(node.dataset.turn) }
: null;
if (
!node &&
current?.item &&
!current.reading &&
e.target.closest('.space') &&
!stage.ignoreTap
) {
if (pulled(e)) return;
const other = address(stage.objectAt(e.clientX, e.clientY));
if (other) location.hash = other;
else up(current.key);
return;
}
if (!node && pressedOff && e.detail < 2 && !pulled(e) && offNote(e.target)) {
up(current.parent);
return;
}
if (node?.matches('.return,.crumb,.leave') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
e.preventDefault();
relist = !!node.matches('.return') && !!history.state?.listed;
up(node.hash.slice(1));
return;
}
if (!node && skill && current?.key === 'roles' && e.target.closest('.space') && !stage.ignoreTap) ask(null);
if (node?.hash && route && node.hash !== location.hash && !dialog.open) {
const container = node.closest('.mast,.paper,.targets,.story,.vacant');
if (container) {
const group = ['mast', 'paper', 'targets', 'story', 'vacant'].find((c) =>
container.classList.contains(c),
);
focusFor.set(route, '.' + group + ' a[href="' + node.hash + '"]');
}
}
if (node?.matches('.menu')) {
openMenu(true);
return;
}
if (node?.matches('a[href^="#read-"]') && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
bookmarks.delete(node.hash.slice(1));
if (location.hash === node.hash) scrollTo(0, 0);
}
if (dialog.open && node?.matches('.work-guide a[data-link]') && !current.reading && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
listed = true;
history.replaceState({ ...history.state, shelf: { top: dialog.scrollTop, link: node.dataset.link } }, '');
} else if (dialog.open && node?.matches('.work-guide a[href^="resume.html"]') && !current.reading && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
history.replaceState({ ...history.state, shelf: { top: dialog.scrollTop, link: '' } }, '');
} else if (dialog.open && (e.target === dialog || node?.matches('[data-command="dismiss"],[data-command="door"]'))) forget();
if (e.target === dialog || node?.matches('a,[data-command="dismiss"]')) openMenu(false);
switch (node?.dataset.command) {
case 'list':
openMenu(true, true);
break;
case 'shelf':
openMenu(true, false, true);
break;
case 'work':
openMenu(true, false, 'work');
break;
case 'door':
openMenu(true);
break;
case 'reset':
stage.reset();
break;
case 'copy': {
const string = node.dataset.copy;
const address = node.closest('.desk,.card').querySelector('.address');
try {
await navigator.clipboard.writeText(string);
notice('Copied');
} catch {
if (!address.isConnected) break;
address.textContent = string;
const range = document.createRange();
range.selectNodeContents(address);
getSelection().removeAllRanges();
getSelection().addRange(range);
notice('Selected. Press ' + (/Mac|iP/.test(navigator.platform) ? '⌘C' : 'Ctrl+C') + ' to copy it.');
}
break;
}
case 'ask':
if (skill !== node.dataset.skill && stage.moved) stage.reset();
ask(skill === node.dataset.skill ? null : node.dataset.skill);
break;
}
});
function cancelTravel() {
if (pageTurn) {
pageTurn.skipTransition();
pageTurn = null;
}
delete document.documentElement.dataset.turn;
for (const el of [stage.lens, stage.picture, $('.curtain')])
el.getAnimations().forEach((a) => a.cancel());
$('.flying')?.remove();
$('.brand .flight').style.visibility = '';
for (const animation of sheet.getAnimations()) animation.cancel();
$('.curtain').style.background = '';
$('.curtain').replaceChildren();
document.body.classList.remove('leaving', 'arriving');
stage.el.querySelector('.passage')?.classList.remove('passage');
}
let roomAhead = null;
function enter(id, old, decoded) {
const dest = pages[id];
if (dest.reading || dest.item?.todo) opened.add(dest.item.id);
const home = dest.key === 'garden';
const reading = Boolean(dest.reading);
const name = 'Rasheed Alhaddad';
const keyboard = document.activeElement?.matches(':focus-visible');
if (route) {
if (current.reading) {
const bookmark = {
y: storyPosition,
expanded: page.querySelector('.aside')?.open,
};
bookmarks.set(route, bookmark);
if (visit) visits.set(visit, bookmark);
} else scrollTopFor.set(route, [sheet.scrollTop, scrollY]);
}
current = dest;
route = id;
mark();
document.title = home ? name : dest.title + ', ' + name;
document.body.dataset.room = dest.key;
const bar = $('meta[name="theme-color"]');
bar.content = home ? '#aac8d2' : '#37200e';
document.body.classList.toggle('reading', reading);
$('#house').hidden = reading;
$('.mast').hidden = reading;
page.hidden = !reading;
$('.foot').hidden = !!dest.item;
document.body.classList.toggle('inspecting', !!dest.item && !reading);
$('.leave').setAttribute('aria-label', 'Back to the house');
$('.location').textContent = pages[dest.key].title;
$('.location').hidden = home || !!dest.item;
if (!home && old?.key === 'garden') beenInside = true;
$('.room-action').innerHTML = roomAction(dest.key);
document.querySelectorAll('.version, .skip').forEach((el) => (el.href = textOf(id)));
document.querySelectorAll('a[href^="resume.html"]').forEach((el) => (el.href = cvOf(id)));
sheet.hidden = !dest.item || reading;
sheet.classList.toggle(
'opposite',
(cameras[dest.key]?.points[dest.item?.id] || cameras[dest.key]?.points['read-' + dest.item?.id] || dest.item?.point)?.[0] > 0.56,
);
stage.paused = reading;
if (reading) {
sheet.replaceChildren();
page.innerHTML = article(dest);
holdStill(page.querySelector('.kitchen'));
bar.content = coats[dest.item?.id]?.[0] || (dest.key === 'about' ? '#37200e' : '#e8dac5');
const entry = window.navigation?.currentEntry;
const key = entry?.key;
if (key && !visits.has(key)) {
entry.addEventListener('dispose', () => visits.delete(key), { once: true });
}
visit = key;
const bookmark = visits.get(visit) ?? bookmarks.get(id) ?? (old ? null : history.state?.place);
storyPosition = bookmark?.y ?? 0;
const extra = page.querySelector('.aside');
if (extra) {
extra.open = Boolean(bookmark?.expanded);
extra.addEventListener('click', (event) => {
if (!event.target.closest('summary') || extra.open) return;
requestAnimationFrame(() => {
if (!extra.isConnected || !extra.open) return;
const { bottom, height } = extra.getBoundingClientRect();
if (bottom + 16 > innerHeight)
extra.scrollIntoView({
block: height > innerHeight * 0.8 ? 'start' : 'nearest',
behavior: reduceMotion ? 'instant' : 'smooth',
});
});
});
}
if (!navigator.connection?.saveData) {
roomAhead = new Image();
roomAhead.src = 'assets/' + photoFile(assetKey(dest.key) + '-small');
roomAhead.decode().catch(() => {});
}
scrollTo(0, storyPosition);
} else {
page.innerHTML = '';
if (
old?.item &&
!old.reading &&
!dest.item &&
old.key === dest.key &&
!reduceMotion &&
stage.narrow
) {
const shade = document.createElement('div');
shade.className = 'retiring';
shade.setAttribute('aria-hidden', 'true');
shade.append(...sheet.childNodes);
shade.inert = true;
$('#house').append(shade);
shade
.animate([{ transform: 'none' }, { transform: 'translateY(105%)' }], {
duration: 445,
easing: 'cubic-bezier(.55,0,.38,1)',
})
.finished.then(
() => shade.remove(),
() => shade.remove(),
);
}
sheet.innerHTML = dest.item ? summary(dest) : '';
stage.mount(dest.key, links(dest.key), dest.item?.id, decoded || roomAhead, old?.reading);
roomAhead = null;
ask(dest.key === 'roles' ? skill : null);
const [paneY, docY] = old?.parent === id ? scrollTopFor.get(id) || [0, 0] : [0, 0];
sheet.scrollTop = paneY;
scrollTo(0, docY);
if (old && !old.reading && !reduceMotion && dest.item) {
sheet.animate(
[
{ opacity: 0, translate: '0 46px', rotate: '-4deg' },
{ opacity: 1, translate: '0 -5px', rotate: '.7deg', offset: 0.62 },
{ opacity: 1, translate: '0 0', rotate: '0deg' },
],
{ duration: 430, easing: 'cubic-bezier(.2,.75,.3,1)' },
);
sheet.querySelector('.prop')?.animate(
[
{ translate: '0 70%', scale: '.7', opacity: 0 },
{ translate: '0 -6%', scale: '1.04', opacity: 1, offset: 0.65 },
{ translate: '0 0', scale: '1', opacity: 1 },
],
{ duration: 460, delay: 110, fill: 'backwards', easing: 'cubic-bezier(.2,.75,.3,1)' },
);
}
}
if (old) {
const prior = old.item?.id || old.key;
const backTo =
old.parent === id ? document.querySelector('.targets [data-link="' + prior + '"]') : null;
const previous = focusFor.has(id) && old.parent === id ? $(focusFor.get(id)) : null;
const focusable = [previous, backTo].find((el) => el?.getClientRects().length);
const target =
keyboard && focusable
? focusable
: $(reading ? '.story h1' : home ? '.identity h1' : dest.item ? '.paper h1' : '.location');
target?.focus({ preventScroll: true });
}
}
function holdStill(page) {
if (!page) return;
const root = document.documentElement;
const free = (e) =>
e.ctrlKey || !e.cancelable || root.scrollHeight > root.clientHeight + 1 || (window.visualViewport?.scale ?? 1) > 1.01;
let from;
page.addEventListener(
'wheel',
(e) => {
if (!free(e) && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) e.preventDefault();
},
{ passive: false },
);
page.addEventListener('touchstart', (e) => (from = e.touches[0]), { passive: true });
page.addEventListener(
'touchmove',
(e) => {
if (e.touches.length > 1 || !from || free(e)) return;
const to = e.touches[0];
if (Math.abs(to.clientY - from.clientY) >= Math.abs(to.clientX - from.clientX)) e.preventDefault();
},
{ passive: false },
);
}
let unfolded = false;
function unfold(seq, id, old) {
const dest = pages[id];
const closing = old.reading && !dest.reading;
const paging = old.reading && dest.reading;
const root = document.documentElement;
const onScreen = (el) => {
const r = el?.getBoundingClientRect();
return r?.width && r.bottom > 0 && r.top < innerHeight ? el : null;
};
const room = $('#house');
const opening = () => $('.story [data-open]');
const near = old.key === dest.key;
const before = near && !paging && onScreen(closing ? opening() : room);
const name = (el, value) => el && (el.style.viewTransitionName = value);
name(before, 'view');
root.dataset.turn = closing ? 'close' : 'open';
root.classList.toggle('again', paging || unfolded);
unfolded = true;
let after = null;
const flip = document.startViewTransition(() => {
if (seq !== transition) return;
name(before, '');
enter(id, old);
after = before && (closing ? room : opening());
name(after, 'view');
});
pageTurn = flip;
flip.ready.catch(() => {}); // A quick Back skips the pictures and lands directly.
flip.finished.finally(() => {
name(after, '');
if (pageTurn !== flip) return;
pageTurn = null;
delete root.dataset.turn;
});
}
let hurried = null;
document.addEventListener(
'pointerdown',
(e) => {
hurried = null;
if (!pageTurn || e.button || e.target !== document.documentElement) return;
hurried = pageTurn.finished.catch(() => {});
pageTurn.skipTransition();
},
true,
);
document.addEventListener('click', (e) => {
const landed = hurried;
hurried = null;
if (!landed || e.detail > 1) return;
landed.then(() =>
Number.isFinite(e.clientX) && document.elementFromPoint(e.clientX, e.clientY)?.closest('a,button,summary,label')?.click(),
);
});
function sendPlane(pin) {
if (!pin || pin.el.hidden || !viaPlane) return 0;
const r = $('.origami').getBoundingClientRect();
if (!r.width) return 0;
const flight = $('.flight').cloneNode(true);
flight.classList.add('flying');
flight.setAttribute('viewBox', '65 0 52 45');
flight.querySelector('path').remove();
Object.assign(flight.style, { width: r.width + 'px', left: r.left + 'px', top: r.top + 'px' });
document.body.append(flight);
$('.brand .flight').style.visibility = 'hidden';
const [x, y] = pin.xy;
const dx = x - r.left - r.width / 2,
dy = y - r.top - r.height / 2;
flight.animate(
[
{ transform: 'translate(0,0)' },
{
transform: 'translate(' + dx * 0.37 + 'px,' + dy * 0.38 + 'px) rotate(62deg) scale(1.21)',
offset: 0.33,
},
{
transform: 'translate(' + dx * 0.77 + 'px,' + dy * 0.34 + 'px) rotate(21deg) scale(1.07)',
offset: 0.65,
},
{ transform: 'translate(' + dx * 0.98 + 'px,' + dy * 0.9 + 'px) rotate(100deg) scale(.42)', opacity: 1, offset: 0.92 },
{ transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(110deg) scale(.2)', opacity: 0 },
],
{ duration: 620, easing: 'cubic-bezier(.24,.53,.73,.88)', fill: 'forwards' },
);
return 560;
}
function doorway(pin) {
if (!pin || pin.el.hidden) return 'scale(1.12)';
const [x, y] = pin.xy;
const scale = stage.w > 800 ? 3.55 : 2.55;
return (
'translate3d(' +
(stage.w / 2 - x) * scale +
'px,' +
(stage.h / 2 - y) * scale +
'px,0) scale(' +
scale +
')'
);
}
function crossSill(veil, pin, view, image, duration, delay, reverse = false) {
const shape = pin.el.querySelector('.pin').getBoundingClientRect();
const { width, height, left, top, key } = view;
const cx = shape.left + shape.width / 2,
cy = shape.top + shape.height / 2;
const w = innerWidth,
h = innerHeight;
const ratio = Math.max(shape.width / width, shape.height / height);
const transform = (x, y, zoom) => 'translate3d(' + x + 'px,' + y + 'px,0) scale(' + zoom + ')';
const room = (x, y, z) => transform(x - (width * z) / 2, y - (height * z) / 2, z);
const mask = document.createElement('div');
mask.className = 'aperture';
const plate = document.createElement('div');
plate.style.width = width + 'px';
plate.style.height = height + 'px';
const tint = content.tints[assetKey(key)];
const pane = [
(reverse || stage.previewed.has(key)) && 'url(assets/' + key + '-peek.webp)',
tint && 'url("data:image/webp;base64,' + tint + '")',
].filter(Boolean).join() || 'none';
plate.style.backgroundImage = pane;
const setPhoto = () => {
if (image.naturalWidth) plate.style.backgroundImage = 'url("' + image.src + '")';
};
if (image.complete) setPhoto();
else image.addEventListener('load', setPhoto, { once: true });
const glass = document.createElement('div');
glass.className = 'glass';
glass.style.backgroundImage = pane;
plate.append(glass);
mask.append(plate);
veil.replaceChildren(mask);
veil.style.background = 'transparent';
const arch = key === 'contact';
const approach = 0.48;
const zoom = Math.min(3.15, (w * 0.78) / shape.width, (h * 0.83) / shape.height);
const x = cx + (w / 2 - cx) * 0.62,
y = cy + (h / 2 - cy) * 0.62;
const house = (ax, ay, s) =>
transform(ax - w / 2 + (w / 2 - cx) * s, ay - h / 2 + (h / 2 - cy) * s, s);
const px = (v) => v + 'px';
const cropX = (width - shape.width / ratio) / 2;
const cropY = (height - shape.height / ratio) / 2;
glass.style.inset = px(cropY - 1) + ' ' + px(cropX - 1);
const radii = (length, curve) =>
[curve, curve, 0.012, 0.012].map((v) => px((v * length) / ratio)).join(' ');
const corners =
radii(shape.width, arch ? 0.5 : 0.012) + ' / ' + radii(shape.height, arch ? 0.24 : 0.012);
const opening =
'inset(' + [cropY, cropX, cropY, cropX].map(px).join(' ') + ' round ' + corners + ')';
const full = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px / 0px 0px 0px 0px)';
const timing = {
duration,
delay,
easing: 'cubic-bezier(.45,.1,.32,1)',
fill: 'both',
direction: reverse ? 'reverse' : 'normal',
};
const stop = { offset: approach };
stage.lens.animate(
[
{ transform: transform(0, 0, 1), opacity: 1, outlineOffset: '0px' },
{ ...stop, transform: house(x, y, zoom), opacity: 0.92 },
{ transform: house(w / 2, h / 2, zoom * 1.38), opacity: 0, outlineOffset: '1px' },
],
timing,
);
glass.animate(
[
{ opacity: 1 },
{ opacity: 1, offset: 0.4 },
{ opacity: 0, offset: 0.52 },
{ opacity: 0 },
],
{ ...timing, easing: 'linear' },
);
plate.animate(
[
{ transform: room(cx, cy, ratio), clipPath: opening },
{ ...stop, transform: room(x, y, ratio * zoom), clipPath: opening },
{ transform: transform(left, top, 1), clipPath: full },
],
timing,
);
return veil.animate([{ opacity: 0 }, { opacity: 1, offset: 0.17 }, { opacity: 1 }], timing);
}
const crossed = new Set();
async function navigate(e) {
const id = location.hash.slice(1) || 'garden';
if (e?.newURL && e.newURL !== location.href) {
entry = new URL(e.newURL).hash.slice(1) || 'garden';
return;
}
const seq = ++transition;
if (Object.hasOwn(moved, id)) {
location.replace('#' + moved[id]);
return;
}
if (!Object.hasOwn(pages, id)) {
location.replace('#garden');
return;
}
const old = current,
dest = pages[id];
cancelTravel();
const shelf = step(id);
if (route === id) return stage.stepBack();
openMenu(false);
const turn = requestedTurn;
requestedTurn = null;
if (shelf) {
enter(id, old);
openMenu(true, false, 'work', shelf);
return;
}
if (old?.reading && dest.reading && turn?.to === location.hash) bookmarks.delete(id);
if (
old &&
(old.reading || dest.reading) &&
!reduceMotion &&
document.startViewTransition &&
!document.hidden
) {
unfold(seq, id, old);
return;
}
const changeRoom = old && dest.key !== old.key && !old.reading && !dest.reading;
if (!changeRoom || reduceMotion) {
enter(id, old);
return;
}
const returning = dest.key === 'garden';
const fromPin = stage.pins.find((p) => p.id === dest.key);
const veil = $('.curtain');
const entering = old.key === 'garden' && fromPin && !fromPin.el.hidden && !dest.item;
const exiting = returning;
const view = entering ? stage.roomView(dest.key) : exiting ? stage.roomView(old.key) : null;
const previousPhoto = stage.preview;
const room = exiting ? old.key : dest.key;
const again = crossed.has(room);
crossed.add(room);
const outTime = exiting ? (old.item ? 200 : 90) : fromPin ? (again ? 230 : 500) : 200;
const leadTime = old.key === 'garden' && dest.key === 'contact' ? sendPlane(fromPin) : 0;
viaPlane = false;
if (fromPin) fromPin.el.classList.add('passage');
document.body.classList.add('leaving');
stage.stepAside();
const preload = new Image();
preload.fetchPriority = 'high';
preload.src = 'assets/' + photoFile(assetKey(dest.key) + '-small');
const ready = preload.decode().catch(() => {});
if (exiting && old.item) {
const end =
'translate3d(' +
view.left +
'px,' +
view.top +
'px,0) scale(' +
view.width / stage.width +
')';
stage.picture.animate([{ transform: stage.picture.style.transform }, { transform: end }], {
duration: outTime,
fill: 'forwards',
easing: 'cubic-bezier(.25,.12,.25,1)',
});
} else if (!exiting && !entering) {
stage.lens.animate(
[{ transform: 'none' }, { transform: returning ? 'scale(.98)' : doorway(fromPin) }],
{
duration: outTime,
delay: leadTime,
easing: 'cubic-bezier(.42,.02,.67,.51)',
fill: 'forwards',
},
);
}
let fade;
if (entering) fade = crossSill(veil, fromPin, view, preload, outTime, leadTime);
else {
if (exiting) {
veil.style.background = 'center/cover no-repeat url("' + previousPhoto.src + '")';
veil.style.backgroundSize = view.width + 'px ' + view.height + 'px';
veil.style.backgroundPosition = view.left + 'px ' + view.top + 'px';
}
fade = veil.animate(
[
{ opacity: 0, offset: exiting ? (old.item ? 0.66 : 0) : fromPin ? 0.64 : 0.35 },
{ opacity: 1 },
],
{ duration: outTime, delay: leadTime, fill: 'forwards' },
);
}
await fade.finished.catch(() => {});
if (seq !== transition) return;
if (!reduceMotion) {
let timer;
const limit = new Promise((resolve) => {
timer = setTimeout(resolve, 1400);
});
await Promise.race([ready, limit]);
clearTimeout(timer);
if (seq !== transition) return;
}
cancelTravel();
enter(id, old, preload);
if (reduceMotion) return;
const toPin = stage.pins.find((p) => p.id === old.key);
if (returning) {
toPin?.el.classList.add('passage');
document.body.classList.add('arriving');
}
let reveal;
if (exiting && toPin && !toPin.el.hidden) {
reveal = crossSill(veil, toPin, view, previousPhoto, again ? 230 : 475, 0, true);
} else if (entering) {
reveal = stage.lens.animate([{ opacity: 0.94 }, { opacity: 1 }], { duration: 100 });
} else {
const start = returning ? doorway(toPin) : 'scale(1.1)';
stage.lens.animate([{ transform: start }, { transform: 'none' }], {
duration: 230,
easing: 'cubic-bezier(.26,.63,.22,1)',
});
reveal = veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 175, easing: 'ease-out' });
}
stage.settled = reveal.finished.catch(() => {});
await stage.settled;
if (seq !== transition) return;
if (exiting) {
stage.lens.getAnimations().forEach((a) => a.cancel());
veil.replaceChildren();
veil.style.background = '';
reveal.cancel();
}
document.body.classList.remove('arriving');
toPin?.el.classList.remove('passage');
}
sheet.addEventListener('pointerdown', (e) => {
if (e.pointerType !== 'touch' || !e.isPrimary || !stage.narrow) return;
if (!e.target.closest('.card-window, .list h1')) return;
const card = sheet.firstElementChild;
let pull = 0;
const from = e.clientY,
began = e.timeStamp;
const move = (m) => {
if (m.pointerId !== e.pointerId) return;
pull = Math.max(0, m.clientY - from);
card.style.translate = '0 ' + pull + 'px';
};
const end = (m) => {
if (m.pointerId !== e.pointerId) return;
removeEventListener('pointermove', move);
removeEventListener('pointerup', end);
removeEventListener('pointercancel', end);
const flick = pull > 30 && pull / Math.max(1, m.timeStamp - began) > 0.5;
if (m.type === 'pointerup' && (pull > 110 || flick) && card.isConnected) {
up(current.key);
return;
}
card.style.translate = '';
if (pull > 2 && !reduceMotion)
card.animate([{ translate: '0 ' + pull + 'px' }, { translate: '0 0' }], { duration: 180, easing: 'ease-out' });
};
addEventListener('pointermove', move);
addEventListener('pointerup', end);
addEventListener('pointercancel', end);
});
preference.addEventListener('change', () => {
if (!reduceMotion) return;
cancelTravel();
document.querySelectorAll('.paper,.retiring,.page *').forEach((child) => {
child.getAnimations().forEach((animation) => animation.cancel());
});
});
const hush = (on) => document.documentElement.classList.toggle('quiet', on);
hush(true);
addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.metaKey && !e.ctrlKey) hush(false); }, true);
addEventListener('pointerdown', () => hush(true), true);
history.scrollRestoration = 'manual';
addEventListener('pagehide', () => {
if (current?.reading) history.replaceState({ ...history.state, place: { y: scrollY, expanded: page.querySelector('.aside')?.open } }, '');
});
window.addEventListener('hashchange', navigate);
window.addEventListener('keydown', (e) => {
if (dialog.open || e.metaKey || e.ctrlKey || e.altKey) return;
if (e.key === 'Escape') {
e.preventDefault();
if (document.body.classList.contains('leaving')) up(route);
else if (skill && route === 'roles') ask(null);
else if (current?.parent) up(current.parent);
else if (stage.el.classList.contains('peeking')) mark();
else stage.reset();
}
if (current?.reading || current?.item) return;
if (e.target === stage.el && e.key.startsWith('Arrow')) {
e.preventDefault();
stage.look(
Number(e.key === 'ArrowRight') - Number(e.key === 'ArrowLeft'),
Number(e.key === 'ArrowDown') - Number(e.key === 'ArrowUp'),
);
}
if (e.key === '+' || e.key === '=') stage.zoomBy(1);
if (e.key === '-') stage.zoomBy(-1);
if (e.key === '0') stage.reset();
});
Promise.resolve(window.reads).then((avif) => {
modern = Boolean(avif);
navigate();
});

});
