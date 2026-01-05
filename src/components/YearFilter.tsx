import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

interface YearFilterProps {
  years: string[];
  selectedYear: string | null;
  onYearSelect: (year: string | null) => void;
}

export function YearFilter({ years, selectedYear, onYearSelect }: YearFilterProps) {
  return (
    <ScrollArea className="w-full whitespace-nowrap">
      <div className="flex items-center gap-2 pb-2">
        <Button
          variant={selectedYear === null ? 'default' : 'outline'}
          size="sm"
          onClick={() => onYearSelect(null)}
          className={selectedYear === null ? 'gradient-primary' : ''}
        >
          All Years
        </Button>
        {years.map((year) => (
          <Button
            key={year}
            variant={selectedYear === year ? 'default' : 'outline'}
            size="sm"
            onClick={() => onYearSelect(year)}
            className={selectedYear === year ? 'gradient-primary' : ''}
          >
            {year}
          </Button>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
}
