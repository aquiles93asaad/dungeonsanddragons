const { Schema, model } = require('mongoose');

const MonsterSchema = new Schema({
  id:        { type: String, required: true, unique: true },
  name:      String,
  type:      String,
  size:      String,
  cr:        String,
  ac:        Number,
  hpMax:     Number,
  speed:     String,
  atk:       String,
  str: Number, dex: Number, con: Number,
  int: Number, wis: Number, cha: Number,
  desc:      String,
  attacks:   { type: Schema.Types.Mixed, default: [] },
  abilities: String,
  phases:    { type: Schema.Types.Mixed, default: [] },
  rewards:   String,
  loot:      { type: Schema.Types.Mixed, default: [] },
  notes:     String,
  hpCurrent: Number,
  showInLive: { type: Boolean, default: true },
  locationIds: [String], // lugares donde se lo puede encontrar (CampaignLocation.id)
  npcId:     String,   // ficha de combate de un NPC (Npc.id): aparece en "+ NPC" de la Sesión Live, no en "+ Monstruo"
}, { timestamps: true });

module.exports = model('Monster', MonsterSchema);
