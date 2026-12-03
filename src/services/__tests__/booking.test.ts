import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import {
  createBooking,
  getBookings,
  getBookingsByTutor,
  getBookingsByStudent,
  cancelBooking,
  getAvailableSlots,
  type TimeSlot,
} from '../live/bookingService';

const slot: TimeSlot = {
  id: 'slot-test-1',
  tutorId: 'tutor-1',
  date: '2026-12-10',
  startTime: '10:00',
  endTime: '11:00',
  isAvailable: true,
  isBooked: false,
  price: 25,
  currency: 'USD',
};

describe('bookingService', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('generates available slots for a tutor', () => {
    const slots = getAvailableSlots('tutor-1');
    expect(slots.length).toBeGreaterThan(0);
    expect(slots.every(item => item.tutorId === 'tutor-1')).toBe(true);
    expect(slots.every(item => item.isAvailable && !item.isBooked)).toBe(true);
  });

  it('creates and persists a booking', () => {
    const booking = createBooking('tutor-1', 'student-1', slot, 'First lesson');
    expect(booking.status).toBe('confirmed');
    expect(booking.price).toBe(25);
    expect(booking.meetingLink).toMatch(/^https:\/\/meet\.linguaread\.com\//);

    expect(getBookings()).toHaveLength(1);
    expect(getBookingsByTutor('tutor-1')).toHaveLength(1);
    expect(getBookingsByStudent('student-1')).toHaveLength(1);
    expect(getBookingsByStudent('someone-else')).toHaveLength(0);
  });

  it('cancels an existing booking and rejects unknown ids', () => {
    const booking = createBooking('tutor-2', 'student-2', { ...slot, id: 'slot-2', tutorId: 'tutor-2' });
    expect(cancelBooking(booking.id)).toBe(true);
    expect(getBookings()[0].status).toBe('cancelled');
    expect(cancelBooking('does-not-exist')).toBe(false);
  });
});
