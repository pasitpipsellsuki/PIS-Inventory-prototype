import moment from 'moment'
import { DateTime } from 'luxon'

export const defaultDateTime = (value: string | null | DateTime): string | null =>
  value ? moment(value).format('DD / MM / YYYY - HH:mm น.') : value

export const halfDateTime = (value: string | null | DateTime): string | null =>
  value ? moment(value).format('DD/MM/YYYY - hh:mm:ss A') : value

export const defaultDate = (value: string | null | DateTime): string | null =>
  value ? moment(value).format('DD / MM / YYYY') : value

export const defaultTime = (value: string | null | DateTime): string | null =>
  value ? moment(value).format('HH:mm น.') : value

export const isoToDate = (value: string): string => DateTime.fromISO(value).toFormat('yyyy-LL-dd')

export const isoToTime = (value: string): string => DateTime.fromISO(value).toFormat('HH:mm:ss')

export const isoToTime2 = (value: string): string => DateTime.fromISO(value).toFormat('HH:mm')

export const isoToDate2 = (value: string): string => DateTime.fromISO(value).toFormat('d MMM yyyy')
