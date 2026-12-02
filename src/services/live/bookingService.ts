export interface TimeSlot {
  id: string;
  tutorId: string;
  date: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  isBooked: boolean;
  bookedBy?: string;
  price: number;
  currency: string;
}

export interface Booking {
  id: string;
  tutorId: string;
  studentId: string;
  timeSlotId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  currency: string;
  createdAt: Date;
  notes?: string;
  meetingLink?: string;
}

const STORAGE_KEY = 'linguaread-bookings';

function generateTimeSlots(tutorId: string, daysAhead: number = 14): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const now = new Date();

  for (let d = 1; d <= daysAhead; d++) {
    const date = new Date(now);
    date.setDate(date.getDate() + d);
    const dateStr = date.toISOString().split('T')[0];

    // Generate slots from 8am to 8pm
    for (let hour = 8; hour < 20; hour++) {
      const startTime = `${String(hour).padStart(2, '0')}:00`;
      const endTime = `${String(hour + 1).padStart(2, '0')}:00`;

      // Random availability (60% chance)
      const isAvailable = Math.random() > 0.4;

      slots.push({
        id: `slot-${tutorId}-${dateStr}-${hour}`,
        tutorId,
        date: dateStr,
        startTime,
        endTime,
        isAvailable,
        isBooked: false,
        price: 10 + Math.floor(Math.random() * 30),
        currency: 'USD',
      });
    }
  }

  return slots;
}

export function getAvailableSlots(tutorId: string): TimeSlot[] {
  return generateTimeSlots(tutorId).filter(s => s.isAvailable && !s.isBooked);
}

export function getSlotsByDate(tutorId: string, date: string): TimeSlot[] {
  return generateTimeSlots(tutorId).filter(s => s.date === date);
}

export function createBooking(
  tutorId: string,
  studentId: string,
  timeSlot: TimeSlot,
  notes?: string
): Booking {
  const booking: Booking = {
    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    tutorId,
    studentId,
    timeSlotId: timeSlot.id,
    date: timeSlot.date,
    startTime: timeSlot.startTime,
    endTime: timeSlot.endTime,
    status: 'confirmed',
    price: timeSlot.price,
    currency: timeSlot.currency,
    createdAt: new Date(),
    notes,
    meetingLink: `https://meet.linguaread.com/${Math.random().toString(36).substr(2, 12)}`,
  };

  try {
    const existing = getBookings();
    existing.push(booking);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch (error) {
    console.error('[bookingService] Could not persist booking:', error);
    window.dispatchEvent(new CustomEvent('linguaread-service-error', { detail: { source: 'booking', message: '预约未能保存，请重试' } }));
  }

  return booking;
}

export function getBookings(): Booking[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error('[bookingService] Could not load bookings:', error);
    window.dispatchEvent(new CustomEvent('linguaread-service-error', { detail: { source: 'booking', message: '预约记录读取失败' } }));
    return [];
  }
}

export function getBookingsByTutor(tutorId: string): Booking[] {
  return getBookings().filter(b => b.tutorId === tutorId);
}

export function getBookingsByStudent(studentId: string): Booking[] {
  return getBookings().filter(b => b.studentId === studentId);
}

export function cancelBooking(bookingId: string): boolean {
  try {
    const bookings = getBookings();
    const booking = bookings.find(b => b.id === bookingId);
    if (booking) {
      booking.status = 'cancelled';
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
      return true;
    }
    return false;
  } catch (error) {
    console.error('[bookingService] Could not cancel booking:', error);
    window.dispatchEvent(new CustomEvent('linguaread-service-error', { detail: { source: 'booking', message: '取消预约失败' } }));
    return false;
  }
}

export function getUpcomingBookings(studentId: string): Booking[] {
  const now = new Date();
  return getBookingsByStudent(studentId).filter(b => {
    const bookingDate = new Date(b.date);
    return bookingDate >= now && b.status === 'confirmed';
  });
}

export function getPastBookings(studentId: string): Booking[] {
  const now = new Date();
  return getBookingsByStudent(studentId).filter(b => {
    const bookingDate = new Date(b.date);
    return bookingDate < now || b.status === 'completed';
  });
}
