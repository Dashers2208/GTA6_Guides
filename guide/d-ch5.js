G.CH.push({id:"5",name:"Chapter 5",title:"Top of the World, Ma",
blurb:"Seven missions for Giorgio, Mattia and Vinny, then Abe's fee and the finale. Eight endings come from two choices (Shoot or Take Deal in Protective Custody, then Swim For It or the roadblock on the bridge), checked against your relationship, both Criminal Profiles and Family Savings ($2,000,000 for the best one).",
pnr:"Unfinished Business",
tiers:[
 {t:"Main story",c:"#c4004f",lanes:[["c5gi","Giorgio, Abe and the finale"],["c5mt","Mattia"],["c5vn","Vinny (Lucia)"]]},
 {t:"Endings",c:"#2a0f4a",lanes:[["c5en","Where it ends",2]]},
 {t:"Money and after the credits",c:"#7a5a00",lanes:[["c5mo","Money"],["c5fr","After the credits"]]}
],
main:["c5_BIH","c5_TL","c5_VCB","c5_DB","c5_OSG","c5_PC","c5_EOR"],
miss:[["c5_FEE","Pay Abe","Protective Custody waits for it."],["c5_SAV","Move cash into Family Savings","Checking money is lost when the finale starts."],["c5_UB","Manual save","Before you choose Proceed at Abe's door."]],
safe:[["c5_FREE","Side content","Free roam returns after the credits."]],
nodes:[
 ["c5_BIH","c5gi",0,"Bird in the Hand","raul","Gi","auto",0,"B"],
 ["c5_TL","c5gi",1,"Taking Liberties","raul","Gi","marker",0,"B"],
 ["c5_VCB","c5mt",2,"VC Baby (choice)","raul","Mt","marker",0,"B"],
 ["c5_DB","c5vn",2,"Doggie Bag · L","raul","Vn","marker",0,"L"],
 ["c5_OSG","c5gi",3,"Operation Savage Glory","raul","Vn","lock",0,"B"],
 ["c5_HA","c5gi",4,"Honest Abe","task","Ab","marker",0,"E"],
 ["c5_FEE","c5gi",5,"Pay Abe's Fee","gate","Ab","text",0,"E"],
 ["c5_UB","c5gi",6,"Unfinished Business (no return)","dark","Ab","lock",0,"E"],
 ["c5_PC","c5gi",7,"Protective Custody","raul","Ab","marker",0,"B"],
 ["c5_EOR","c5gi",8,"The End of the Road","dark","Ja","auto",0,"B"],
 ["c5_E1","c5en",9,"Shoot: the bridge (4 endings)","main","Lu","auto",0,"B"],
 ["c5_E2","c5en",8,"Take the Deal: the tower (4 endings)","main","Ab","auto",1,"B"],
 ["c5_SAV","c5mo",5,"Family Savings: $2,000,000","task","$","free",0,"E"],
 ["c5_EPI","c5mo",10,"Post-credits epilogue","task","$","auto",0,"E"],
 ["c5_FREE","c5fr",10,"Free roam and 100% checklist","task","$","auto",0,"E"]
]});
G.E.push(
 ["c5_BIH","c5_TL"],["c5_TL","c5_VCB"],["c5_TL","c5_DB"],["c5_VCB","c5_OSG"],["c5_DB","c5_OSG"],["c5_OSG","c5_HA"],["c5_HA","c5_FEE"],["c5_FEE","c5_UB"],["c5_UB","c5_PC"],["c5_PC","c5_EOR"],
 ["c5_EOR","c5_E1",1],["c5_PC","c5_E2",1],["c5_SAV","c5_EPI",1],["c5_EOR","c5_FREE",1]
);
Object.assign(G.D,{
c5_BIH:{g:"Giorgio Gallo",w:"Coast Guard base",t:"Starts as Starting From Zero ends.",s:["Fly the crew to the Coast Guard base","Reach Kevin's boat and enter the hangar through the roof hatch","Destroy two jets with the heavy weapon"],src:["gtm5","vgc5"]},
c5_TL:{g:"Giorgio Gallo",w:"Spa on the gym floor, then his office",t:"Follows Bird in the Hand.",s:["Meet Giorgio and follow him to his office"],r:["Nothing to fail"],src:["gtm5"]},
c5_VCB:{g:"Mattia",w:"The penthouse",t:"After Taking Liberties.",s:["Mattia asks for help"],c:["Help: Lucia distracts Dardan, you take his key fob and drive Mattia to hospital","Refuse: the mission ends within minutes","Both lead on; PowerPyx says it changes a credits scene, Output Lag says nothing later"],src:["gtm5"]},
c5_DB:{g:"Vinny",w:"The penthouse, then a cruise ship",t:"After Taking Liberties.",s:["Board the cruise ship and find Rocco","Feed him the treat and carry him to the landing zone"],src:["gtm5"]},
c5_OSG:{g:"Vinny",w:"A bridge and a cargo ship",t:"After VC Baby and Doggie Bag.",s:["Plant charges on the bridge","Clear the cargo ship and blow it","Move the cargo and escape by helicopter"],r:["Snow Storm trophy","Pegassi Residences and NE 15th Street garages (per Beebom)","$50,000 and your gear back (PowerPyx only)","Free roam returns"],src:["gtm5"]},
c5_HA:{g:"Abe Gonzalez",w:"Abe's Downtown office",t:"Leave the penthouse after Savage Glory.",s:["Drive to Abe's office and sit through the meeting"],r:["Free roam afterwards"],tip:"One guide says Abe warns that checking money will be lost but savings can be protected.",src:["gtm5","vice5"]},
c5_FEE:{g:"Abe Gonzalez",w:"BuckMe",t:"After Honest Abe.",s:["Send the fee to Abe's law group"],r:["Opens Protective Custody"],x:"PowerPyx says $150,000; another guide only says Abe calls to confirm you're paid up.",src:["gtm5","vice5"]},
c5_UB:{g:"",w:"Abe's door",t:"A main entry with no map marker; choosing Proceed at Abe's door starts the finale.",s:["Finish any free-roam business","Move the cash you want to keep into Family Savings"],m:"The final point of no return. Cash you're holding is lost; Family Savings is kept. One guide says you can't save during the last hour.",src:["gtm5","bcch"]},
c5_PC:{g:"Abe Gonzalez",w:"Penthouse, precinct, warehouse",t:"Proceed at Abe's door.",s:["A quiet first half and a drop","A long gunfight from the precinct to the warehouse"],c:["One fan guide says accepting the Mendez deal here forces the Swamp ending, and a Professional profile makes Jason refuse it automatically"],src:["gtm5","bcch"]},
c5_EOR:{g:"",w:"Brian's hangar or Cal's place (sources differ), then a waterfront tower",t:"Starts straight after Protective Custody.",s:["Arm up at the weapons table","Assault the tower to recover the hard drive"],c:["One choice near the end decides the ending","Per one fan guide: Swim for it or No surrender sets the final cutscene; Defend Jason or Stay down sets the Witness Protection variant"],r:["You Gotta Know When to Get Off trophy","The 100% checklist"],src:["gtm5","bcch"]},
c5_E1:{g:"",w:"The bridge, The End of the Road",t:"Choose Shoot (R2/RT) in Protective Custody to reach the final mission.",s:["Swim For It (Triangle/Y), Hot Together relationship, both Professional, $2,000,000 saved: Family Reunion, both live","Swim For It, Hot Together, profiles below Violent, under $2,000,000: Successful Jump, both live but one is jailed","Swim For It with either profile at Violent, Psycho or Irredeemable: Failed Jump, both die","Roadblock Death (R2/RT): a last shootout, both die"],m:"At $2,000,000 in Family Savings, three endings get a different epilogue. Save before Protective Custody so you can try both choices.",src:["ogend"]},
c5_E2:{g:"",w:"Abe's tower, Protective Custody",t:"Take Deal (Cross/A) appears about 60 seconds into the standoff.",s:["After a breakup, both Professional, at least $500,000 saved: Successful Penthouse Escape, both live and one is on the run","After a breakup, Take Deal then Stay Down (Square/X): The Sacrifice, one lives","After a breakup, Take Deal then R2/RT: Failed Penthouse Escape, both die","Still a couple: Méndez's Deal, both die and the final mission is skipped"],m:"The tower endings skip The End of the Road entirely.",src:["ogend"]},
c5_SAV:{g:"",w:"BuckMe",t:"Before the finale.",s:["Build Family Savings toward $2,000,000"],r:["One guide says it changes the post-credits epilogue, not the ending route"],x:"Other outlets tie an ending to $2 million; Output Lag says that isn't confirmed.",src:["bcch","gtm5"]},
c5_EPI:{g:"",w:"",t:"After the credits.",s:["Epilogue scene affected by your savings, per one guide"],src:["bcch"]},
c5_FREE:{g:"",w:"Leonida",t:"After the credits you return to the point before the finale.",s:["Pick up side content","Start the finale again if you want a different ending"],r:["100% checklist unlocks; Family Savings carries over (PowerPyx)"],src:["gtm5","vice5"]}
});
Object.assign(G.AKA,{});
