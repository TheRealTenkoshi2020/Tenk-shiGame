"""Author-facing adaptation additions, each indexed to a stable room ID."""
from pathlib import Path
import json
R=Path(__file__).resolve().parents[1];p=R/'game/src/campaign.json';levels=json.loads(p.read_text())
# Each room receives an authored observation and a follow-up conversation, not repeated chapter filler.
rows={
'P01':[
('Scuffed concrete, layers of wax on the curb, and an old crack mark out the route he has attempted a dozen times.','Tenkōshi: I keep landing too far forward. One more try. No one is keeping score but me.'),
('The bowl is empty except for wheel marks and the faint sound of someone tuning a radio beyond the fence.','Tenkōshi: There is a point where thinking about the trick gets in the way. You just feel where the board is.'),
('Rin waits near the fence, watching him return with his board under one arm.','Rin: You always say one more time.','Tenkōshi: And eventually one more time works.'),
('The early-2000s Explorer waits in the lot. Kaito, Aya, Rin and the unnamed coworker are the other occupants of the coming journey.','Kaito: Come on. We can talk on the way.','Tenkōshi: Alright. Let me grab the board.')],
'P02':[
('There is no familiar horizon in the ICU. Only ventilation, intermittent voices and the soft rhythm of a monitor.','Ayame: You do not have to answer. I am here.','Clinician: We are monitoring the response. There is no reliable prediction yet.'),
('Ayame has separated her research notes into observed responses, unanswered questions and ideas that have not been tested.','Ayame: A clean result is not proof that the person is recovering. We need to understand the signal and the person.'),
('The red trace repeats a command that does not occur in the authored procedure. The experimental mesh was intended to bridge injured pathways.','Ayame: That command was not part of my program. Preserve the log. Do not erase the original.'),
('A notebook is open beside the bed. Its last page is ordinary handwriting rather than technical notation.','Ayame: Even if all you can manage is one signal, that is somewhere we can begin.')],
'P03':[
('The window seems to divide into shapes that do not line up. The therapist gives him time to locate the matching object.','Tenkōshi: I know where it should be. Knowing and seeing are not the same right now.','Therapist: We can change the exercise. You tell me what you need.'),
('The polished rails have worn patches where countless hands have gripped them. There is no finish-line clock.','Tenkōshi: My legs feel like someone else is operating them.','Therapist: A small movement is still a movement. Rest when you need to.'),
('Objects and simple words lie on the practice table. The purpose is communication, not speed.','Tenkōshi: I can hear the word in my head.','Ayame: Take as much time as you need. I am listening.'),
('His old board rests against the wall, scratched and unchanged while the person who rode it has been rebuilding himself.','Tenkōshi: I never had to think about how to stand on it.','Ayame: You are learning a different relationship with movement. That does not erase the old one.')],
'P04':[
('The workbench carries handwritten dates beside each experiment. Improvements and failures are recorded with equal care.','Tenkōshi: If I change everything at once, I learn nothing. I need to know what this body is actually doing.'),
('The training mat is scuffed from repeated attempts. The practice targets measure control rather than strength.','Tenkōshi: A stronger signal means nothing if I cannot stop it. Begin slowly. Repeat the part that failed.'),
('A hostile red diagnostic trace persists behind otherwise normal readings. Its instruction is not a personal thought.','Tenkōshi: It can report a signal. It does not get to define what I am.'),
('A late-night text conversation remains open. Several years have passed since the crash; the relationship is beginning online.','Himebiari: What were you doing before I interrupted?','Tenkōshi: Trying to make sense of an old result. Talking to you is a useful change of subject.')],
'P05':[
('The apartment contains ordinary traces of a life not defined solely by the mesh: a cup, a jacket, a notebook and an unread message.','Tenkōshi: I should stop treating every quiet hour as another experiment.','Himebiari: Then take one. You can tell me about the rest later.'),
('Public routes climb above service routes, turning the same city into two very different experiences.','Tenkōshi: They built the stairs for the people who keep the lifts moving. Nobody put a window here.'),
('The malfunctioning drone repeatedly follows a damaged route. The nearby maintenance panel identifies it as equipment, not a human target.','Tenkōshi: It has a faulty instruction. Shut down the machine and leave the rest of the street alone.'),
('A public display holds a face for an instant longer than its normal refresh interval. The local diagnostic has no matching request.','Tenkōshi: I did not send that. If something answered, I need to know what it thought it was answering.')],
'L01':[
('A corroded drain reflects a corporate display. For one instant the recorded image and its reflection disagree.','Tenkōshi: The timestamp is already there. Someone prepared that image before I walked underneath it.'),
('A worker has improvised a shelter from discarded panels. A registry error has locked the official shelter door.','Worker: Yesterday my access card worked. Today the terminal says I was never assigned one.','Tenkōshi: Keep the card. I will see whether the local relay can open the door.'),
('The independent relay stands above the flood line. Its physical clock has not synchronized to the corporate network.','Tenkōshi: Two clocks, two records. If one changes, the difference itself tells us something.'),
('An old dispatch printer preserves the route even after the display is erased. The freight line is the next independently verifiable lead.','Tenkōshi: I have a route, not a suspect. Follow the evidence before deciding what it means.')],
'L02':[
('The shift record names a worker whose locker still contains ordinary belongings, despite the registry no longer recognizing that person.','Tenkōshi: A change in a database cannot turn someone into a machine part. Copy both records.'),
('The carriage shudders across the freight track. Local telemetry is stamped by an isolated controller.','Tenkōshi: The old machine does not know which history it was supposed to forget.'),
('Three dispatch circuits can be routed independently. Their order matters because the local copies must survive the central purge.','Tenkōshi: I need the original sequence, not the neatest-looking one.'),
('The recovered transmission points toward the rooftops, where municipal surveillance loses sight of private receivers.','Tenkōshi: The next signal is above us. We can get there without asking permission from the same network that erased the worker.')],
'L03':[
('A fire escape rattles in the wind. Across the street, corporate towers rise above a maintenance district built from older structures.','Tenkōshi: From up here the city almost looks peaceful. Only if you are too far away to hear the machinery.'),
('A caretaker waters a garden on a roof marked for demolition. The plants have survived several abandoned redevelopment notices.','Caretaker: They can close the stairwell. They cannot make a seed read a demolition order.','Tenkōshi: Keep growing them.'),
('The billboard scaffold is an unadvertised route around surveillance. It exposes the machinery behind the city’s flawless public images.','Tenkōshi: The illusion has a service entrance. There is always something holding it up.'),
('The two receiver logs carry the same unfamiliar signature. The distant ring of a telephone recalls Ayame’s sudden death.','Tenkōshi: I remember standing still while the whole world continued. I need to go back to her research.')],
'L04':[
('The scanner tags experimental interfaces as unregistered equipment. Its record contains a signature older than the current corporate database.','Tenkōshi: That signature predates this checkpoint. My mother’s notes might be the only honest record left.'),
('A service bypass is designed for emergency egress rather than citizen surveillance. Its local circuit has a separate authentication path.','Tenkōshi: Use the service route. I do not need to destroy the whole checkpoint to get through it.'),
('The Warden protects the last barrier. Its distinct attack phases are evidence of escalating security, not a change in the story’s ultimate antagonist.','Tenkōshi: Watch its posture. Wait for the opening. Do not fight the part of the machine that is already moving away.'),
('The study has not changed in the way a person expects a room to change after loss. Her chair, notes and workstation are still here.','Tenkōshi: I keep expecting her to come back into this room.','Tenkōshi: The work is still here. I need to see what she left unfinished. The choice to transfer it is mine.')],
'L05':[
('The elevated bridge crosses a city designed to separate those who see the skyline from those who maintain it.','Tenkōshi: The code is in the mesh. That does not mean I understand what happened in her study.'),
('A polished directory divides visitors into categories. The maintenance entrance is listed in small print.','Tenkōshi: Every immaculate surface is somebody’s work. They have built a city that refuses to acknowledge the hands that keep it alive.'),
('Two copies of the same registry disagree about an imported process. Neither is sufficient to identify it.','Mesh diagnostic: Imported code is present. Communication has not been authorized.','Tenkōshi: Then it remains an observation until I decide otherwise.'),
('The atrium offers a quiet physical space. An unfamiliar process requests an opportunity to communicate; it has not yet been accepted.','Tenkōshi: I will listen. I am not giving you permission to decide for me.')],
'L06':[
('The registry gate responds to a combined signature, a capability that did not exist in Tenkōshi before the bond.','Samira: I can be here without being visible. The aura is an action, not the whole of who I am.','Tenkōshi: Then I can call on it and set it aside.'),
('A paper identity record sits beside a digital duplicate. The archivist has preserved both because the corporate database can be rewritten.','Archivist: It is not much, but it means the person still has a name somewhere.','Samira: Two independent records are more useful than a thousand copies of the same lie.'),
('The scanning corridor cycles through visible pulses and short recovery intervals. It is possible to pass without treating every obstacle as an enemy.','Samira: The scanner rests between pulses.','Tenkōshi: Good. Let us spend less energy than it expects.'),
('The extracted survey describes infrastructure older than the city. It does not explain its origin.','Samira: I can show you the route the record suggests.','Tenkōshi: Before we follow it, I need to tell Himebiari why I am doing this.')],
'L07':[
('The pool reflects moving clouds and a distant service gantry. There is no immediate threat in this room.','Tenkōshi: I can stand here without checking every reflection. That feels unfamiliar.','Samira: We do not have to make the quiet useful.'),
('The observation gallery overlooks gardens reserved for verified citizens and the corridors underneath that sustain them.','Tenkōshi: Same view, different lives. The architecture tells the truth even when the directory does not.'),
('A private communication channel lets Tenkōshi speak without the district’s public surveillance interface.','Himebiari: Start with what you know. Then tell me what you are afraid might be true.','Tenkōshi: I will not turn those into the same thing.'),
('The next route is not a secret departure. Both people have had the opportunity to speak and ask questions.','Himebiari: I am not asking you to pretend this is safe. I am asking you not to shut me out.','Tenkōshi: I will keep you informed.')],
'L08':[
('The vault preserves an old foundation plan underneath a revised corporate survey. The discrepancies are structural rather than decorative.','Samira: The measurements are older than the building surrounding us.','Tenkōshi: We need an independent copy.'),
('The authentication chamber provides independent dates, geometric measurements and incomplete route markers.','Tenkōshi: Check the values that actually agree. Do not fill the gaps just because the system expects a complete answer.'),
('The lockdown prevents ordinary retrieval, but the copies are already stored locally. Destroying the archive would erase evidence.','Samira: We can leave with what we have.','Tenkōshi: Then protect the record, not the corporation’s definition of ownership.'),
('The archive guardian protects the maintenance descent. Its defeat opens a physical route rather than revealing the source of the ancient signal.','Tenkōshi: It is a door with a machine in front of it. Whatever waits underneath is a separate question.')],
'L09':[
('The storm drains carry the city’s water below its oldest documented construction. The platform machinery still responds to local controls.','Samira: The municipal network does not account for this branch.','Tenkōshi: Then the map is incomplete.'),
('The bypass preserves pressure instead of simply draining the passage. It was built to maintain a living system, not an arbitrary platform puzzle.','Tenkōshi: Open it in the order the mechanism needs. We are guests in whatever this is.'),
('Two old maintenance plates share an unfamiliar geometric mark. The older one predates the city’s public foundation history.','Samira: The pattern repeats. I do not yet know what it means.','Tenkōshi: Record the pattern. Leave the interpretation open.'),
('The sealed shaft amplifies a response that is independent of municipal transmission. It leads deeper into the machine district.','Samira: The response is stronger here.','Tenkōshi: Stronger is not the same as hostile. Let us find out what is responding.')],
'L10':[
('The turbines continue turning at intervals although the official operating records have long since stopped.','Tenkōshi: Something keeps choosing the next cycle. It reminds me of my own reconstruction.'),
('The cooling circuit has an independent bypass. Proper sequencing avoids overloading an already fragile system.','Samira: The machine is sustaining a pathway, not restoring the whole installation.','Tenkōshi: Sometimes continuity is enough.'),
('Two notations occupy the same schematic. One is recognizable engineering, the other a pattern with no agreed translation.','Tenkōshi: Do not replace the unknown notation with our own labels. We may need the exact original later.'),
('The power chamber feeds a route toward inhabited service spaces. Its records lead to people rather than another sealed archive.','Samira: There is activity ahead that is not machine telemetry.','Tenkōshi: Then we should ask the people who live there.')],
'L11':[
('A resident has made a small home in an old maintenance bay. Handmade furniture interrupts the uniform industrial architecture.','Resident: The city left this place behind. We did not.','Tenkōshi: I can see that.'),
('The paintings mix old industrial markings with the imagination of the children who grew up here.','Tenkōshi: The walls look different when someone decides they can belong to more than a company.'),
('A community table holds scraps of paint, food and improvised repairs. It is a gathering place, not a checkpoint.','Resident: We painted the things we wanted to see. It started with one wall.','Samira: A small decision can change the meaning of a large place.'),
('The quiet room recalls a memory of Tsuyumi at eight years old, determined to win a sparring match.','Tenkōshi: I remember her face when she thought she had finally beaten me. It was worth losing.','Samira: That was a different kind of victory.')],
'L12':[
('The cavern bridges connect structures whose materials have no obvious relationship to the city above.','Samira: The signal is coherent across separate surfaces.','Tenkōshi: Then we can compare them.'),
('The threshold responds to independent harmonic patterns. No explanation appears simply because the patterns align.','Tenkōshi: A match tells us something is related. It does not tell us everything about the relationship.'),
('The chamber’s access pattern responds to the shared signature when Source aura is active. It remains physically distinct from corporate technology.','Samira: This is familiar in a way I cannot yet explain.','Tenkōshi: We can return when we have more than a feeling.'),
('The route back toward the sanctuary is open. The discovery does not require immediate escalation.','Tenkōshi: The Sanctum. I need somewhere the city cannot keep interrupting our thoughts.','Samira: Yes. Let us take the record with us.')],
'L13':[
('The tunnel absorbs the metallic noise of the city. Water and distant air movement become audible.','Tenkōshi: I had forgotten how much noise I was filtering out.','Samira: You can let the filters rest here.'),
('The water reflects the surroundings without advertising or automated correction. Its motion does not respond to the network.','Tenkōshi: That reflection belongs to the water. Not to a machine deciding what I should see.'),
('The arch marks a boundary between urban infrastructure and a space that invites reflection.','Samira: We do not have to perform here.','Tenkōshi: I want to remember what that feels like.'),
('The threshold opens into the Sanctum. Nothing demands combat, a password or proof of worth.','Tenkōshi: We came here to understand, not to win.','Samira: Then we can begin by listening.')],
'L14':[
('The court holds old stone and unfamiliar light. Its detailed final design remains a creative production task.','Tenkōshi: There are parts of this place that make the city look young.','Samira: Young things can still matter.'),
('Two complementary reflections retain separate outlines even when their harmonics overlap.','Tenkōshi: When I feel you respond, I still need to know which choice is mine.','Samira: And I need my choices to remain mine.'),
('The central shrine is a place to examine the bond rather than a mechanism that forces a merger.','Samira: I am not smaller when you do not manifest the aura.','Tenkōshi: Nor am I less human when I choose to use it.'),
('The private alcove offers rest. The next action can wait until both are ready.','Samira: I have watched so much begin. Yet I am still learning what a quiet moment means to you.','Tenkōshi: Then stay. We do not have to explain it.')],
'L15':[
('The unfinished artwork contains deliberate changes that differ from the first sketch. They are decisions, not mistakes.','Tenkōshi: I used to look at what she made and think immediately of how to improve it. I should first see what she wanted to make.'),
('A set of colors records Mitensai’s chosen order. The player follows her decision instead of imposing a more symmetrical arrangement.','Mitensai: I changed that part because the other color felt wrong to me.','Tenkōshi: Show me how you decided.'),
('At the family table, the artist’s explanation matters as much as the finished picture.','Mitensai: I wanted it to look like something nobody had seen yet.','Tenkōshi: Then tell me about the world you saw while making it.'),
('The painting is not a quest reward. It is a part of a person he loves and an opportunity to express pride.','Tenkōshi: I am proud of you, not because you made what I expected, but because you made something I never would have imagined.')],
'L16':[
('The training court offers controlled practice without making danger the measure of progress.','Samira: Try the movement before the force.','Tenkōshi: If I can stop it when I choose, it is becoming useful.'),
('The construct telegraphs an action before committing. Defense is a choice between movement and protection, not a requirement to absorb every strike.','Samira: You do not owe an attack to every movement.','Tenkōshi: Wait. See what it is actually doing.'),
('The harmonic gate requires a voluntary Source manifestation. Withdrawing the aura afterward does not sever the bond.','Samira: Call the light when you want it. I am still here when you do not.','Tenkōshi: That is the difference between a companion and a command.'),
('A foreign signal interrupts the controlled training pattern. Its origin is unverified.','Tenkōshi: Stop the trial. I do not want to answer an unknown signal with more power.','Samira: Agreed. We will examine the interruption.')],
'L17':[
('A transmission claims a familiar signature without a valid independent source. The local log contradicts it.','Samira: It says the earlier signal was mine.','Tenkōshi: What does the isolated record say?'),
('The verification hall preserves timestamps outside both the corporate system and Samira’s own channel.','Tenkōshi: If something wants my trust, it does not get it merely by sounding familiar.','Samira: That includes me.'),
('Compromised scanners respond to a false signal. Their visible pulses remain a physical obstacle even when their messages are misleading.','Tenkōshi: Check what can be observed. Do not let the warning choose the whole route.'),
('The tower’s external route leads toward the reflection district. The message is designed to exploit fear, not simply to block access.','Samira: The transmission is trying to isolate us.','Tenkōshi: We will not reward it with certainty we do not have.')],
'L18':[
('Two apparent paths occupy the same visual space. Only one has a corresponding physical return.','Tenkōshi: I see both of them.','Samira: The sensors disagree. Let us verify what remains when the projection is interrupted.'),
('The gallery repeats a familiar scene with subtle changes. The independent relay order is the reliable guide.','Unknown signal: You already know what she is hiding.','Tenkōshi: You do not get to tell me what I know.'),
('The interference corridor attacks perception rather than the physical integrity of every machine.','Samira: I can identify the inconsistency. I cannot demand belief.','Tenkōshi: That is why we check together.'),
('The proxy is a mechanism supporting the interference. Disabling it opens an escape route but does not establish the identity of its creator.','Tenkōshi: First I need to tell Himebiari what happened. We can investigate the rest without hiding it from her.')],
'L19':[
('The private refuge offers room for a conversation without an immediate external threat.','Himebiari: Tell me exactly what you experienced.','Tenkōshi: Something interfered with my senses. It wanted me to distrust her. I do not know where it came from.'),
('There is a difference between an observed event, an interpretation and a fear. Neither person is asked to suppress their uncertainty.','Himebiari: I am allowed to be afraid. That does not mean I cannot decide for myself.','Tenkōshi: I will not pretend to know the parts I cannot explain.'),
('Ordinary objects recall the family’s life beyond the ongoing threat. They give the investigation a reason other than winning.','Tenkōshi: There are things I want to come home to. I cannot make every answer another reason to leave.'),
('The boundary window reports failing protection. The family conversation ends with an agreed action rather than an abrupt abandonment.','Samira: The perimeter signal is failing.','Himebiari: Then go carefully. Tell me what you find.','Tenkōshi: I will.')],
'L20':[
('The damaged perimeter contains evacuation access and independent control points. Repairing the route matters more than destroying all hostile equipment.','Tenkōshi: Open a path first. The people inside are the reason we are here.'),
('The defense corridor gives the player space to protect the exit while disabling hostile constructs.','Samira: We do not need to pursue them beyond the route.','Tenkōshi: Keep the passage open.'),
('Three compromised relays are maintaining an intrusion directed at the shared pathways. The original hostile mesh process remains an unresolved question.','Samira: This signal is not an ordinary security command. It is targeting our connection.','Tenkōshi: Isolate the relays without confusing the attacker’s goal with its identity.'),
('The physical proxy loses its link in stages. Its defeat interrupts the breach, not the entire hostile consciousness.','Samira: I recognize the Exiled. Its purpose is to destroy me.','Tenkōshi: Then our survival matters. But disabling this machine is not the same as ending the threat.')],
'L21':[
('The abstract archive contains observations rather than a complete account of creation. The surviving information should not be treated as a finished religious text.','Samira: There are things from before your world that I remember only as patterns.','Tenkōshi: Tell me what you can, and leave the rest open.'),
('Twelve signatures form the surviving record. The seventh is associated with Samira’s origin, while the Source is greater than this surviving record.','Samira: Twelve Sparks. I was born of the Seventh, on the thirteenth day. But what came before the count is not something your clocks can hold.'),
('A pathway responds to the combined signatures. It does not require the two minds to surrender their distinction.','Tenkōshi: You have existed longer than anything I can imagine.','Samira: And yet I want to know why that little light bends when you move. I have never finished being curious.'),
('The next record concerns the Key. Its incomplete nature is explicit; there is no invented explanation of the whole Directive.','Samira: The next fragment may tell you why I sought you.','Tenkōshi: It will not tell me what I have to become.')],
'L22':[
('The harmonic pathway responds to Tenkōshi and Samira together, but the response is not an instruction to abandon personal choice.','Tenkōshi: If a record named me before my world existed, what did it actually know?','Samira: Perhaps a possibility. It did not live your life for you.'),
('The memory fragments suggest a selection that predates ordinary human time. Their gaps remain visible.','Tenkōshi: I want to know what was observed, not what someone decided it meant afterward.'),
('The verification field contains broken data channels. It permits a match to known signatures without manufacturing the missing information.','Samira: You are more than a prediction.','Tenkōshi: And you are more than the function the record describes.'),
('The threshold leads to the surviving Reunification material. Both choose to proceed with uncertainty intact.','Tenkōshi: We read the Directive as evidence, not as an order.','Samira: Together.')],
'L23':[
('The broken conduits carry intermittent traces that no longer agree with one another. Their instability is physical, not proof of a malicious intention.','Tenkōshi: We cannot make the fragments say more just by forcing more energy through them.'),
('The trial restores only the channels that can be independently identified. Missing sections remain intentionally blank.','Samira: Some of these signals were never recorded here.','Tenkōshi: Then leave a space for them instead of inventing an answer.'),
('The convergence chamber responds to two distinct minds. Something about the observation seems incomplete, but no definitive hidden observer is identified.','Tenkōshi: The record responds to me without addressing me.','Samira: I noticed that too. It is a question, not a revelation.'),
('The open gate marks the limit of the surviving record. It is not a canonical explanation of Reunification or an ending of the original novel.','Tenkōshi: We have reached the end of this map.','Samira: Not the end of what there is to learn.')],
'L24':[
('The quiet passage restores a familiar harmonic without the compromised red signal. The absence of interference is a moment, not a guarantee.','Samira: The silence is real for now.','Tenkōshi: Then I want to notice it.'),
('The shared harmonic can be restored without requiring continuous manifestation. The aura remains a deliberate action.','Samira: We can let the light rest.','Tenkōshi: The bond does not need to prove itself every moment.'),
('The surviving records contain evidence, questions, and the knowledge that the people waiting at home are not an obstacle to transcendence.','Tenkōshi: I have spent so long trying to become something more. I do not want to forget what I am becoming it for.'),
('The horizon remains open. No definitive fate for Tenkōshi, Samira, the Source or the Exiled is invented.','Samira: What will you do now?','Tenkōshi: Go home. Tell them what we learned. Then choose the next step.')]
}
for l in levels:
 for r,extra in zip(l['rooms'],rows[l['id']]):
  r['optional']['text']=r['name']+' — '+extra[0]
  r['dialogue']=[x for x in r['dialogue'] if x!='Narration: This was not Samira.']+list(extra[1:])
p.write_text(json.dumps(levels,ensure_ascii=False,indent=2));print('rooms',sum(len(l['rooms']) for l in levels),'dialogue words',sum(len(' '.join(r['dialogue']).split()) for l in levels for r in l['rooms']))
