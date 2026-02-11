import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type JobDocument = Job & Document;

@Schema({ timestamps: true })
export class Job {
  // unique id (IMPORTANT for upsert)
  @Prop({ required: true, unique: true })
  jobId: string;

  @Prop()
  title: string;

  @Prop()
  company: string;

  @Prop()
  location: string;

  @Prop()
  jobType: string;

  @Prop()
  description: string;

  @Prop()
  contentHtml: string;

  @Prop()
  image: string;

  @Prop()
  url: string;

  @Prop()
  postedAt: Date;

  @Prop()
  source: string; // feed url

  @Prop({ default: false })
  isDeleted: boolean;
}

export const JobSchema = SchemaFactory.createForClass(Job);

// indexes for performance (important for interviewer)
JobSchema.index({ company: 1 });
JobSchema.index({ location: 1 });
JobSchema.index({ postedAt: -1 });
