#!/usr/bin/env python3
"""The map's source: edit here, run it, then run check.py and outline.py."""
import json, pathlib
Q=[("q-machine","Can a machine be conscious?",[]),
("q-now","Are today's AI systems conscious?",["q-machine"]),
("q-know","How could we tell?",["q-machine"]),
("q-patient","Could an AI matter morally for its own sake?",["q-machine"]),
("q-rights","Should any AI have rights or protections?",["q-patient"])]
# id, term, meaning, source, differs from (same word or easily confused)
D=[("d-phenomenal","Phenomenal consciousness","There is something it is like, from the inside, to be in the state.","nagel1974",["d-access"]),
("d-access","Access consciousness","A state's content is available for reasoning and for guiding speech and action.","block1995",["d-phenomenal"]),
("d-sentience-broad","Sentience (broad)","The capacity for any subjective experience at all.","browning2022",["d-sentience-narrow"]),
("d-sentience-narrow","Sentience (narrow)","The capacity for experience that feels good or bad to the one having it.","birch2024",["d-sentience-broad"]),
("d-hard","The hard problem","Explaining why there is experience at all, over and above explaining what a mind does.","chalmers1995",[]),
("d-functional","Functional organization","The pattern of causes and effects among a system's parts, whatever the parts are made of.","chalmers1995b",[]),
("d-indicator","Indicator property","A feature, drawn from a scientific theory of consciousness, that can be looked for in an AI system.","butlin2023",[])]
# id, text, {question: yes|no|bears}, needs definitions, rests on claims
C=[("c-computation","Running the right computation is enough for consciousness.",{"q-machine":"yes"},["d-phenomenal","d-functional"],["c-substrate"]),
("c-substrate","What a mind is made of doesn't matter, only how it is organized.",{"q-machine":"yes"},["d-functional"],[]),
("c-syntax","Following a program is not enough for understanding.",{"q-machine":"no"},[],[]),
("c-biology","Consciousness depends on being a living thing.",{"q-machine":"no"},["d-phenomenal"],[]),
("c-structure","Consciousness depends on physical cause and effect in the hardware, not on the software.",{"q-machine":"bears"},["d-phenomenal"],[]),
("c-now-no","Today's AI systems are probably not conscious.",{"q-now":"no"},["d-phenomenal","d-indicator"],[]),
("c-near","Some AI systems could be conscious in the near future.",{"q-machine":"yes"},["d-phenomenal"],[]),
("c-behaviour","How a machine behaves can be good enough evidence of its mind or its moral status.",{"q-know":"yes"},[],[]),
("c-inside","We have to look at how a system works inside, not only at what it does.",{"q-know":"bears"},["d-indicator"],[]),
("c-suffer","Being able to suffer is enough to matter morally.",{"q-patient":"bears"},["d-sentience-narrow"],[]),
("c-same","An AI that differs from us in no relevant way deserves the same moral consideration.",{"q-patient":"yes"},[],[]),
("c-precaution","We should take precautions while we are still unsure.",{"q-rights":"yes"},["d-sentience-narrow"],["c-suffer"]),
("c-ban","We should not build AI that might suffer.",{"q-rights":"bears"},["d-sentience-narrow"],["c-suffer"]),
("c-no-person","Robots should not be treated as persons, legally or morally.",{"q-rights":"no"},[],[])]
# id, name, author ids, year, source, gist, supports, attacks, replies_to
A=[("a-language-test","The language test",["descartes"],1637,"descartes1637","A machine could not answer fittingly whatever is said to it, as even the dullest person can. That shows it lacks reason.",[],[],[]),
("a-suffer","Can they suffer?",["bentham"],1789,"kniess2018","What matters about animals is not whether they can reason or talk, but whether they can suffer.",["c-suffer"],[],[]),
("a-other-minds","The other-minds reply",["turing"],1950,"turing1950","We never see inside anyone else's mind. By polite convention we take people to think, so a machine that does as well in conversation should be treated the same way.",["c-behaviour"],[],[]),
("a-many-bodies","Many bodies, one pain",["putnam"],1967,"sep-mr","Very different creatures seem able to feel pain, so pain is not one particular brain state.",["c-substrate"],[],[]),
("a-china-brain","The China brain",["block"],1978,"block1978","Link a billion people by radio so they copy the workings of one mind. It is hard to believe the whole crowd has experiences.",[],["c-computation","c-substrate"],[]),
("a-room","The Chinese Room",["searle"],1980,"searle1980","A person who follows rules for Chinese symbols can pass for a speaker without understanding a word. So running the program isn't understanding.",["c-syntax"],["c-computation","c-behaviour"],[]),
("a-systems","The systems reply",[],1980,"sep-room","The person is only one part. The whole system may understand Chinese.",[],["c-syntax"],["a-room"]),
("a-systems-answer","Searle on the systems reply",["searle"],1980,"searle1980","If any system that processes information counts, then minds are everywhere, even in a stomach.",["c-syntax"],[],["a-systems"]),
("a-robot","The robot reply",[],1980,"sep-room","Put the computer in a robot with cameras and motors, and its symbols would connect to the world.",[],["c-syntax"],["a-room"]),
("a-robot-answer","Searle on the robot reply",["searle"],1980,"searle1980","Camera input is just more symbols. And the reply quietly admits that symbols alone aren't enough.",["c-syntax"],[],["a-robot"]),
("a-fading","Fading qualia",["chalmers"],1995,"chalmers1995b","Swap neurons one at a time for chips that do the same job. It is implausible that experience would fade or vanish along the way.",["c-substrate"],[],["a-china-brain"]),
("a-iit","Integrated information",["tononi","koch"],2015,"tononi2015","On this theory a digital computer would experience next to nothing, even while faithfully simulating a human brain.",["c-structure"],["c-computation","c-behaviour"],[]),
("a-slaves","Robots should be slaves",["bryson"],2010,"bryson2010","Robots are owned tools. Calling them persons, or giving them responsibility, distracts from human well-being.",["c-no-person"],[],[]),
("a-no-difference","No relevant difference",["schwitzgebel","garza"],2015,"schwitzgebel2015","Unequal moral treatment needs a relevant difference. Some possible AIs would have none.",["c-same"],[],[]),
("a-equivalence","Ethical behaviourism",["danaher"],2020,"danaher2020","A robot that behaves roughly like a being we already grant moral status can deserve that status too.",["c-behaviour"],["c-no-person"],[]),
("a-more-evidence","More than behaviour",["smids"],2020,"smids2020","Behaviour is one kind of evidence. A theory that shuts out every other kind is a poor guide.",[],["c-behaviour"],["a-equivalence"]),
("a-moratorium","A pause until 2050",["metzinger"],2021,"metzinger2021","Creating machine experience risks creating suffering on a huge scale, so work that aims at it should stop until 2050.",["c-ban"],[],[]),
("a-indicators","The indicator checklist",["butlin","long","bengio","birch","schwitzgebel"],2023,"butlin2023","Check AI systems against what the leading theories say consciousness needs. The authors conclude that no current system looks conscious, but see no obvious technical barrier to building one that has these features.",["c-now-no","c-near","c-inside"],[],[]),
("a-llm","Could a language model be conscious?",["chalmers"],2023,"chalmers2023","Current models lack recurrent processing, a global workspace and unified agency. Their successors may not.",["c-now-no","c-near"],[],[]),
("a-agents","Language agents and the workspace",["goldstein","kirk-giannini"],2024,"goldstein2024","If global workspace theory is right, language agents might easily be made conscious, if they are not already.",["c-near"],["c-now-no"],[]),
("a-gaming","The gaming problem",["birch"],2024,"birch2024","An AI trained on human writing can show the signs of sentience without having it. Look for deeper markers in how it computes.",["c-inside"],["c-behaviour"],[]),
("a-framework","Sentience candidates",["birch"],2024,"birch2024","If there is a serious case that a system can suffer, ignoring that risk is reckless. Weigh precautions in proportion.",["c-precaution"],[],[]),
("a-welfare","Taking AI welfare seriously",["long","sebo","birch","chalmers"],2024,"long2024","There is a realistic possibility of conscious or strongly agentic AI soon, so companies should start preparing now.",["c-near","c-precaution"],[],[]),
("a-life","Life, not just computing",["seth"],2025,"seth2025","We have assumed that computing is enough. Consciousness may depend instead on our nature as living organisms.",["c-biology"],["c-computation"],[])]
# person, claim, stance, note, source. Only where the stance isn't plain from their own argument.
P=[("butlin","c-computation","working-assumption","Adopted to make progress, not argued for.","butlin2023"),
("long","c-computation","working-assumption","Adopted to make progress, not argued for.","butlin2023"),
("seth","c-near","leans-against","Unlikely on the current path; more plausible as AI becomes more brain-like or life-like.","seth2025"),
("singer","c-suffer","for","If a being suffers, that suffering has to count.","singer-guide")]
O=[("public-poll","c-now-no","U.S. adults who say some AI systems are sentient now","about 20%",2023,None,"anthis2024","Pushes against the claim"),
("public-poll","q-rights","U.S. adults who support legal rights for sentient AI","38%",2023,None,"anthis2024",""),
("public-poll","c-ban","U.S. adults who support banning sentient AI","69%",2023,None,"anthis2024",""),
("public-poll","c-now-no","People in a U.S. sample who gave ChatGPT some degree of consciousness","67%",2024,300,"colombatto2024","Pushes against the claim. A small sample"),
("expert-survey","q-machine","Median chance that digital minds are possible in principle","90%",2025,67,"caviola2025","The authors warn that the panel may lean toward people who take the idea seriously"),
("expert-survey","c-near","Median chance that digital minds exist by 2030","20%",2025,67,"caviola2025","")]
PEOPLE=dict(descartes="René Descartes",bentham="Jeremy Bentham",turing="Alan Turing",putnam="Hilary Putnam",block="Ned Block",searle="John Searle",chalmers="David Chalmers",tononi="Giulio Tononi",koch="Christof Koch",bryson="Joanna Bryson",schwitzgebel="Eric Schwitzgebel",garza="Mara Garza",danaher="John Danaher",smids="Jilles Smids",metzinger="Thomas Metzinger",butlin="Patrick Butlin",long="Robert Long",bengio="Yoshua Bengio",birch="Jonathan Birch",goldstein="Simon Goldstein",sebo="Jeff Sebo",seth="Anil Seth",singer="Peter Singer")
PEOPLE["kirk-giannini"]="Cameron Domenico Kirk-Giannini"
ax="https://arxiv.org/abs/"
# id: citation, url, checked: abstract = we read the abstract on arXiv; excerpt = we saw search excerpts of the work or of a reference work about it
S={"descartes1637":("Descartes, Discourse on the Method, Part Five (1637)","https://sites.pitt.edu/~gmas/1800/DESCARTE.htm","excerpt"),
"kniess2018":("Bentham, Introduction to the Principles of Morals and Legislation (1789), as discussed by Kniess","https://1000wordphilosophy.com/2022/03/18/bentham-on-animals/","excerpt"),
"singer-guide":("Singer, Animal Liberation (1975), study guide","https://utilitarianism.net/peter-singer-animal-liberation/","excerpt"),
"turing1950":("Turing, Computing Machinery and Intelligence, Mind 59 (1950)","https://www.cs.princeton.edu/courses/archive/fall13/cos402/readings/turing.pdf","excerpt"),
"sep-mr":("Stanford Encyclopedia of Philosophy, Multiple Realizability, on Putnam (1967)","https://plato.stanford.edu/entries/multiple-realizability/","excerpt"),
"nagel1974":("Nagel, What Is It Like to Be a Bat?, Philosophical Review (1974)","https://en.wikipedia.org/wiki/What_Is_It_Like_to_Be_a_Bat%3F","excerpt"),
"block1978":("Block, Troubles with Functionalism, Minnesota Studies in the Philosophy of Science 9 (1978)","https://rintintin.colorado.edu/~vancecd/phil201/Block.pdf","excerpt"),
"searle1980":("Searle, Minds, Brains, and Programs, Behavioral and Brain Sciences 3 (1980)","https://zoo.cs.yale.edu/classes/cs458/lectures/minds-brains-and-programs.pdf","excerpt"),
"sep-room":("Stanford Encyclopedia of Philosophy, The Chinese Room Argument","https://plato.stanford.edu/entries/chinese-room/","excerpt"),
"block1995":("Block, On a Confusion about a Function of Consciousness, Behavioral and Brain Sciences 18 (1995)","https://web-archive.southampton.ac.uk/cogprints.org/231/1/199712004.html","excerpt"),
"chalmers1995":("Chalmers, Facing Up to the Problem of Consciousness, Journal of Consciousness Studies (1995)","https://personal.lse.ac.uk/robert49/teaching/ph103/pdf/chalmers1995.pdf","excerpt"),
"chalmers1995b":("Chalmers, Absent Qualia, Fading Qualia, Dancing Qualia, in Conscious Experience (1995)","https://consc.net/papers/qualia.html","excerpt"),
"bryson2010":("Bryson, Robots Should Be Slaves, in Close Engagements with Artificial Companions (2010)","https://researchportal.bath.ac.uk/en/publications/robots-should-be-slaves/","excerpt"),
"tononi2015":("Tononi and Koch, Consciousness: Here, There and Everywhere?, Phil. Trans. R. Soc. B 370 (2015)","https://pmc.ncbi.nlm.nih.gov/articles/PMC4387509","excerpt"),
"schwitzgebel2015":("Schwitzgebel and Garza, A Defense of the Rights of Artificial Intelligences, Midwest Studies in Philosophy 39 (2015)","https://faculty.ucr.edu/~eschwitz/SchwitzPapers/AIRights-150915.htm","excerpt"),
"danaher2020":("Danaher, Welcoming Robots into the Moral Circle, Science and Engineering Ethics 26 (2020)","https://philarchive.org/archive/DANWRI","excerpt"),
"smids2020":("Smids, Danaher's Ethical Behaviourism, Science and Engineering Ethics (2020)","https://link.springer.com/10.1007/s11948-020-00230-4","excerpt"),
"metzinger2021":("Metzinger, Artificial Suffering, Journal of Artificial Intelligence and Consciousness (2021)","https://philarchive.org/archive/METASA-4","excerpt"),
"browning2022":("Browning and Birch, Animal Sentience, Philosophy Compass (2022)","https://eprints.soton.ac.uk/475389/1/Philosophy_Compass_2022_Browning_Animal_sentience.pdf","excerpt"),
"birch2024":("Birch, The Edge of Sentience, Oxford University Press (2024)","https://library.oapen.org/handle/20.500.12657/93755","excerpt"),
"seth2025":("Seth, Conscious Artificial Intelligence and Biological Naturalism, Behavioral and Brain Sciences (2025)","https://sussex.figshare.com/articles/journal_contribution/Conscious_artificial_intelligence_and_biological_naturalism/28649519","excerpt"),
"colombatto2024":("Colombatto and Fleming, Neuroscience of Consciousness (2024)","https://pmc.ncbi.nlm.nih.gov/articles/PMC11008499","excerpt"),
"butlin2023":("Butlin, Long and 17 others, Consciousness in Artificial Intelligence (2023)",ax+"2308.08708","abstract"),
"chalmers2023":("Chalmers, Could a Large Language Model Be Conscious? (2023)",ax+"2303.07103","abstract"),
"goldstein2024":("Goldstein and Kirk-Giannini, A Case for AI Consciousness (2024)",ax+"2410.11407","abstract"),
"long2024":("Long, Sebo and 8 others, Taking AI Welfare Seriously (2024)",ax+"2411.00986","abstract"),
"anthis2024":("Anthis and others, Perceptions of Sentient AI and Other Digital Minds, AIMS survey (2024)",ax+"2407.08867","abstract"),
"caviola2025":("Caviola and Saad, Futures with Digital Minds: Expert Forecasts in 2025 (2025)",ax+"2508.00536","abstract")}
Z=lambda keys,rows:[dict(zip(keys.split(),r)) for r in rows]
m={"format":"argument-map-1","as_of":"2026-12-30",
"questions":Z("id text under",Q),"definitions":Z("id term meaning source not_the_same_as",D),
"claims":Z("id text answers needs rests_on",C),
"arguments":Z("id name authors year source gist supports attacks replies_to",A),
"positions":Z("person claim stance note source",P),
"opinion":Z("kind about measure value year n source note",O),"votes":[],
"people":PEOPLE,"sources":{k:dict(zip(("cite","url","checked"),v)) for k,v in S.items()}}
p=pathlib.Path(__file__).parent.parent/"data/map.json"
p.write_text(json.dumps(m,indent=1,ensure_ascii=False)+"\n")
