import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type ImportLogDocument = ImportLog & Document;

@Schema({ timestamps: true })
export class ImportLog {
  @Prop()
  fileName: string; // api url

  @Prop()
  totalFetched: number;

  @Prop()
  totalImported: number;

  @Prop()
  newJobs: number;

  @Prop()
  updatedJobs: number;

  @Prop()
  failedJobs: number;

  @Prop({ type: [String], default: [] })
  failedReasons: string[];
}

export const ImportLogSchema = SchemaFactory.createForClass(ImportLog);
