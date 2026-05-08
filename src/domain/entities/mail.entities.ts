import { CardEntities } from "./card.entities";
import { EnvelopeEntities } from "./envelope.entities";
import { QueryEntities } from "./global/QueryEntities";
import { MascotEntities } from "./mascot.entities";

export interface MailEntities {
  id: number;
  from: string;
  to: string;
  body: string;
  header: string;
  photo: string;
  createdAt: Date;
  updatedAt: Date;
  Card?: CardEntities | null;
  cardId?: number | null;
  Envelope?: EnvelopeEntities | null;
  envelopeId?: number | null;
  Mascot?: MascotEntities | null;
  mascotId?: number | null;
  closing?: string | null;
}
export interface MailCreateEntities {
  from: string;
  to: string;
  body: string;
  header: string;
  photo?: File | string | null;
  cardId?: number | null;
  envelopeId?: number | null;
  mascotId?: number | null;
  closing?: string | null;
}

export interface MailUpdateEntities {
  from?: string;
  to?: string;
  body?: string;
  header?: string;
  photo?: File | string | null;
  cardId?: number | null;
  envelopeId?: number | null;
  mascotId?: number | null;
  closing?: string | null;
}

export interface MailParamEntities {
  id?: number;
  name?: string;
  logo?: string;
  color?: string;
  textColor?: string;
}

export interface MailQueryEntities extends QueryEntities {
  from?: string;
  to?: string;
}
