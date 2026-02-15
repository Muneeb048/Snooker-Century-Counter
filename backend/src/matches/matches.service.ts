import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Match } from './match.schema';

@Injectable()
export class MatchesService {
  constructor(@InjectModel(Match.name) private matchModel: Model<Match>) {}

  async create(matchData: Partial<Match>): Promise<Match> {
    const match = new this.matchModel(matchData);
    return match.save();
  }

  async findAll(): Promise<Match[]> {
    return this.matchModel.find().sort({ createdAt: -1 }).exec();
  }

  async findOne(id: string): Promise<Match | null> {
    return this.matchModel.findById(id).exec();
  }

  async delete(id: string): Promise<Match | null> {
    return this.matchModel.findByIdAndDelete(id).exec();
  }
}
