import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
export class MatchPlayer {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, default: 0 })
  totalScore: number;

  @Prop({ default: 0 })
  highestBreak: number;

  @Prop({
    type: [
      {
        score: { type: Number },
        isCentury: { type: Boolean },
      },
    ],
    default: [],
  })
  breaks: { score: number; isCentury: boolean }[];
}

@Schema({ timestamps: true })
export class Match extends Document {
  @Prop({ type: [MatchPlayer], required: true })
  players: MatchPlayer[];

  @Prop({ required: true })
  winner: string;

  @Prop({ required: true })
  date: string;
}

export const MatchSchema = SchemaFactory.createForClass(Match);
