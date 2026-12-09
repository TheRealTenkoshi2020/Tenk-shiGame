/* Working art direction for Myke's opening-level review. Expand only after approval. */
(function(W){
  'use strict';
  W.OPENING_STYLE={
    version:'6.3.0',name:'Visual Rebirth',status:'working-reference',
    principles:['Grounded human scale','Soft directional light','Tactile matte surfaces','Restrained signal red','Readable interaction space'],
    chapters:{
      P01:{name:'Last light',palette:{plaster:0x9c927f,cloth:0xb8ad95,steel:0x626b6c,wood:0x77604c,accent:0xb8805b},fog:0xb59a81,fogDensity:.0075,sun:0xffdfba,sunPosition:[-38,18,-30],hemi:0xffd8b5,ground:0x68645c,hemiIntensity:.72,sunIntensity:1.08,camera:{yaw:.25,pitch:.20}},
      P02:{name:'The bedside',palette:{plaster:0xbfc7be,cloth:0xe2dfd1,steel:0x788784,wood:0x95816b,accent:0x8aada4},fog:0xc6c7bd,fogDensity:.008,sun:0xffdfb4,sunPosition:[-8,10,-9],hemi:0xe2e9df,ground:0x686d6b,hemiIntensity:.84,sunIntensity:1.12,room:{w:9.6,d:10.6,h:3.7},camera:{yaw:.42,pitch:.32}},
      P03:{name:'The first steps',palette:{plaster:0xb4bfb8,cloth:0xb8c9bd,steel:0x71817e,wood:0x9b876c,accent:0x789e96},fog:0xbbc9c5,fogDensity:.008,sun:0xe2e9df,sunPosition:[-15,17,-13],hemi:0xd6e7e3,ground:0x586664,hemiIntensity:.95,sunIntensity:1.05,room:{w:23.6,d:25.6,h:4.4},camera:{yaw:.18,pitch:.3}},
      P04:{name:'A room kept awake',palette:{plaster:0x4f5f63,cloth:0x87928a,steel:0x616d73,wood:0x886c51,accent:0xc39968},fog:0x384c58,fogDensity:.01,sun:0xf3ce9e,sunPosition:[-8,12,6],hemi:0xb5c7d0,ground:0x414b50,hemiIntensity:.57,sunIntensity:.78,room:{w:23.6,d:25.6,h:4.4},camera:{yaw:.2,pitch:.3}}
    },
    budgets:{textureMax:1024,shadows:'one global directional shadow; decorative lights do not cast shadows',staticBatching:true,animation:'subtle ambience with reduced-motion alternative'},
    canon:{newDialogue:false,newCharacters:false,approvedCharacterReplacement:false,greenBondEffectsBeforeConsent:false}
  };
})(globalThis.WorldRebirth);
