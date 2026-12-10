/* Kitsune Foundry 6.4 — coordinated P01–P04 light and material grade (working art, owner review pending).
   Runs after the Visual Rebirth art pass on the existing spaces; no layout, collider or gameplay change.
   Every value is a proposal for Myke's template review. Original project code. */
(function(W){
  'use strict';
  const GRADES={
    P01:{intent:'Golden hour worth remembering: low amber sun, cool sky fill, warm aerial haze, deeper contrast',
      exposure:.95,sun:{color:0xffa158,intensity:2.3},hemi:{sky:0x86a9d8,ground:0x5a4434,intensity:.25},fog:{color:0xd6ab88,density:.0088},
      recolor:[[0x737c56,0x66703f],[0x787e58,0x6b7443],[0x475b3e,0x4a6236]]},
    P02:{intent:'Soft diffuse window light, controlled sterile highlights, readable caregiver staging',
      exposure:1.0,sun:{color:0xffe4c4,intensity:1.32},hemi:{sky:0xd2e2e8,ground:0x6c7570,intensity:.38},points:{color:0xffd2a0,intensity:.42,distance:3.8}},
    P03:{intent:'Restorative daylight: warmer, lower-key room so the three targets and the walkway read first',
      exposure:.90,sun:{color:0xfff0d8,intensity:1.22},hemi:{sky:0xdbe6df,ground:0x6b6858,intensity:.27},fog:{color:0xb9c4bd,density:.008},
      recolor:[[0xb9c5bc,0x8f9a8b],[0xb4bfb8,0xaab3a8],[0xb8c9bd,0xb0bdb0]]},
    P04:{intent:'Evening workshop: dim ambient, warm practical pools over the bench and notebook, blue night outside',
      exposure:1.06,sun:{color:0xffbf86,intensity:.72},hemi:{sky:0xa9bccb,ground:0x3b4246,intensity:.15},points:{color:0xffc78c,intensity:.95,distance:5.6},
      recolor:[[0x4f5f63,0x655d52],[0x87928a,0x8a8476]]}
  };
  function applyCanonicalGrade(ch,{T,group,scene,hemi,sun,renderer}){const g=GRADES[ch];if(!g)return null;const counts={recolored:0,points:0};
    if(g.exposure)renderer.toneMappingExposure=g.exposure;if(g.sun){sun.color.setHex(g.sun.color);sun.intensity=g.sun.intensity;}if(g.hemi){hemi.color.setHex(g.hemi.sky);hemi.groundColor.setHex(g.hemi.ground);hemi.intensity=g.hemi.intensity;}
    if(g.fog&&scene.fog){scene.fog.color.setHex(g.fog.color);if('density' in scene.fog)scene.fog.density=g.fog.density;}
    const map=new Map(g.recolor||[]),seen=new Set();
    group.traverse(o=>{if(g.points&&o.isPointLight){o.color.setHex(g.points.color);o.intensity=g.points.intensity;o.distance=g.points.distance;counts.points++;}
      if(!o.isMesh||o.userData.dynamic||o.isSkinnedMesh)return;for(const m of [].concat(o.material||[])){if(seen.has(m)||!m.color)continue;seen.add(m);const to=map.get(m.color.getHex());if(to!==undefined){m.color.setHex(to);counts.recolored++;}}});
    return {chapter:ch,version:'6.4.0',intent:g.intent,...counts};}
  Object.assign(W,{CANONICAL_GRADES:GRADES,applyCanonicalGrade});
})(globalThis.WorldRebirth);
