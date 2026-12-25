'use client';

import { useState, FormEvent, useMemo } from 'react';
import { Calendar, Clock, MapPin, User, Sparkles, AlertCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { BirthDetails } from '@/types/astro';

interface CityOption {
  name: string;
  state: string;
  lat: number;
  lon: number;
}

const INDIAN_CITIES: CityOption[] = [
  { name: 'New Delhi', state: 'Delhi', lat: 28.6139, lon: 77.209 },
  { name: 'Mumbai', state: 'Maharashtra', lat: 19.076, lon: 72.8777 },
  { name: 'Bengaluru', state: 'Karnataka', lat: 12.9716, lon: 77.5946 },
  { name: 'Hyderabad', state: 'Telangana', lat: 17.385, lon: 78.4867 },
  { name: 'Chennai', state: 'Tamil Nadu', lat: 13.0827, lon: 80.2707 },
  { name: 'Kolkata', state: 'West Bengal', lat: 22.5726, lon: 88.3639 },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lon: 73.8567 },
  { name: 'Ahmedabad', state: 'Gujarat', lat: 23.0225, lon: 72.5714 },
  { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873 },
  { name: 'Lucknow', state: 'Uttar Pradesh', lat: 26.8467, lon: 80.9462 },
  { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739 },
  { name: 'Surat', state: 'Gujarat', lat: 21.1702, lon: 72.8311 },
  { name: 'Nagpur', state: 'Maharashtra', lat: 21.1458, lon: 79.0882 },
  { name: 'Indore', state: 'Madhya Pradesh', lat: 22.7196, lon: 75.8577 },
  { name: 'Bhopal', state: 'Madhya Pradesh', lat: 23.2599, lon: 77.4126 },
  { name: 'Patna', state: 'Bihar', lat: 25.5941, lon: 85.1376 },
  { name: 'Chandigarh', state: 'Chandigarh', lat: 30.7333, lon: 76.7794 },
  { name: 'Kochi', state: 'Kerala', lat: 9.9312, lon: 76.2673 },
  { name: 'Thiruvananthapuram', state: 'Kerala', lat: 8.5241, lon: 76.9366 },
  { name: 'Bhubaneswar', state: 'Odisha', lat: 20.2961, lon: 85.8245 },
  { name: 'Guwahati', state: 'Assam', lat: 26.1445, lon: 91.7362 },
  { name: 'Amritsar', state: 'Punjab', lat: 31.634, lon: 74.8723 },
  { name: 'Ujjain', state: 'Madhya Pradesh', lat: 23.1765, lon: 75.7885 },
  { name: 'Haridwar', state: 'Uttarakhand', lat: 29.9457, lon: 78.1642 },
  { name: 'Rishikesh', state: 'Uttarakhand', lat: 30.0869, lon: 78.2676 },
  { name: 'Mysuru', state: 'Karnataka', lat: 12.2958, lon: 76.6394 },
  { name: 'Coimbatore', state: 'Tamil Nadu', lat: 11.0168, lon: 76.9558 },
  { name: 'Madurai', state: 'Tamil Nadu', lat: 9.9252, lon: 78.1198 },
  { name: 'Visakhapatnam', state: 'Andhra Pradesh', lat: 17.6868, lon: 83.2185 },
  { name: 'Nashik', state: 'Maharashtra', lat: 19.9975, lon: 73.7898 },
  { name: 'Vadodara', state: 'Gujarat', lat: 22.3072, lon: 73.1812 },
  { name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081 },
  { name: 'Kanpur', state: 'Uttar Pradesh', lat: 26.4499, lon: 80.3319 },
  { name: 'Prayagraj', state: 'Uttar Pradesh', lat: 25.4358, lon: 81.8463 },
  { name: 'Ranchi', state: 'Jharkhand', lat: 23.3441, lon: 85.3096 },
];

const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];

interface BirthFormProps {
  onSubmit: (details: BirthDetails) => void | Promise<void>;
  loading?: boolean;
  submitLabel?: string;
}

export default function BirthForm({
  onSubmit,
  loading = false,
  submitLabel = 'Generate Kundli',
}: BirthFormProps) {
  const [name, setName] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [hour, setHour] = useState('09');
  const [minute, setMinute] = useState('30');
  const [ampm, setAmpm] = useState<'AM' | 'PM'>('AM');
  const [birthPlace, setBirthPlace] = useState('New Delhi');
  const [birthCountry, setBirthCountry] = useState('India');
  const [birthState, setBirthState] = useState('Delhi');
  const [latitude, setLatitude] = useState(28.6139);
  const [longitude, setLongitude] = useState(77.209);
  const [timeAccuracy, setTimeAccuracy] = useState<
    'exact' | 'approximate' | 'unknown'
  >('exact');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const citySuggestions = useMemo(() => {
    const q = birthPlace.trim().toLowerCase();
    if (!q) return INDIAN_CITIES.slice(0, 8);
    return INDIAN_CITIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [birthPlace]);

  const handleSelectCity = (city: CityOption) => {
    setBirthPlace(city.name);
    setBirthState(city.state);
    setLatitude(city.lat);
    setLongitude(city.lon);
    setShowSuggestions(false);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!dateOfBirth) {
      setError('Please select your date of birth.');
      return;
    }
    if (!birthPlace.trim()) {
      setError('Please enter your birth place.');
      return;
    }

    // Convert 12h to 24h HH:MM
    let h24 = parseInt(hour, 10);
    if (ampm === 'PM' && h24 !== 12) h24 += 12;
    if (ampm === 'AM' && h24 === 12) h24 = 0;
    const timeOfBirth = `${String(h24).padStart(2, '0')}:${minute}`;

    const details: BirthDetails = {
      name: name.trim() || undefined,
      dateOfBirth,
      timeOfBirth,
      birthPlace: `${birthPlace.trim()}${birthState ? `, ${birthState}` : ''}, ${birthCountry}`,
      latitude,
      longitude,
      timezone: 'Asia/Kolkata',
      timezoneOffset: 5.5,
      timeAccuracy,
    };

    await onSubmit(details);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-400" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Full Name (Optional)"
          type="text"
          placeholder="e.g. Aarav Kulkarni"
          value={name}
          onChange={(e) => setName(e.target.value)}
          icon={<User className="h-4 w-4" />}
        />

        <Input
          label="Date of Birth"
          type="date"
          value={dateOfBirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
          icon={<Calendar className="h-4 w-4" />}
          required
        />
      </div>

      {/* Time of Birth */}
      <div className="space-y-1.5">
        <label className="text-sm text-text-secondary font-medium flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-gold" />
          Time of Birth
        </label>
        <div className="grid grid-cols-3 gap-3">
          <select
            value={hour}
            onChange={(e) => setHour(e.target.value)}
            disabled={timeAccuracy === 'unknown'}
            className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-gold disabled:opacity-50"
          >
            {Array.from({ length: 12 }, (_, i) =>
              String(i + 1).padStart(2, '0')
            ).map((h) => (
              <option key={h} value={h}>
                {h} hr
              </option>
            ))}
          </select>

          <select
            value={minute}
            onChange={(e) => setMinute(e.target.value)}
            disabled={timeAccuracy === 'unknown'}
            className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-gold disabled:opacity-50"
          >
            {Array.from({ length: 60 }, (_, i) =>
              String(i).padStart(2, '0')
            ).map((m) => (
              <option key={m} value={m}>
                {m} min
              </option>
            ))}
          </select>

          <select
            value={ampm}
            onChange={(e) => setAmpm(e.target.value as 'AM' | 'PM')}
            disabled={timeAccuracy === 'unknown'}
            className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-gold disabled:opacity-50"
          >
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>

      {/* Birth Place with autocomplete */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative md:col-span-1">
          <Input
            label="Birth City"
            type="text"
            placeholder="Search Indian city..."
            value={birthPlace}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
            onChange={(e) => {
              setBirthPlace(e.target.value);
              setShowSuggestions(true);
            }}
            icon={<MapPin className="h-4 w-4" />}
            required
          />
          {showSuggestions && citySuggestions.length > 0 && (
            <div className="absolute z-20 mt-1 w-full rounded-lg border border-border-gold bg-card shadow-xl max-h-48 overflow-y-auto">
              {citySuggestions.map((city) => (
                <button
                  key={`${city.name}-${city.state}`}
                  type="button"
                  onMouseDown={() => handleSelectCity(city)}
                  className="w-full px-3 py-2 text-left text-xs hover:bg-gold/10 flex items-center justify-between text-text-primary border-b border-border/50 last:border-0"
                >
                  <span className="font-medium">{city.name}</span>
                  <span className="text-text-muted">{city.state}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm text-text-secondary font-medium">
            Birth State
          </label>
          <select
            value={birthState}
            onChange={(e) => setBirthState(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2.5 text-sm text-text-primary focus:outline-none focus:border-gold"
          >
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <Input
          label="Birth Country"
          type="text"
          value={birthCountry}
          onChange={(e) => setBirthCountry(e.target.value)}
        />
      </div>

      {/* Time Accuracy */}
      <div className="space-y-2">
        <label className="text-sm text-text-secondary font-medium block">
          Birth Time Accuracy
        </label>
        <div className="grid grid-cols-3 gap-3">
          {(
            [
              { value: 'exact', label: 'Exact', desc: 'Recorded time' },
              { value: 'approximate', label: 'Approximate', desc: '±15–30 mins' },
              { value: 'unknown', label: 'Unknown', desc: 'Uses 12:00 PM' },
            ] as const
          ).map((opt) => (
            <label
              key={opt.value}
              className={`flex flex-col rounded-lg border p-3 cursor-pointer transition-colors ${
                timeAccuracy === opt.value
                  ? 'border-gold bg-gold/10'
                  : 'border-border bg-surface hover:border-gold/40'
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="radio"
                  name="timeAccuracy"
                  value={opt.value}
                  checked={timeAccuracy === opt.value}
                  onChange={() => setTimeAccuracy(opt.value)}
                  className="text-gold focus:ring-gold"
                />
                <span className="text-sm font-medium text-text-primary">
                  {opt.label}
                </span>
              </div>
              <span className="text-[11px] text-text-muted mt-0.5 pl-5">
                {opt.desc}
              </span>
            </label>
          ))}
        </div>
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        loading={loading}
        className="w-full"
      >
        <Sparkles className="h-4 w-4" />
        {submitLabel}
      </Button>
    </form>
  );
}
