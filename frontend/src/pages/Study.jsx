import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, BookOpen } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { categories, getTermsByCategory, getAllTerms, searchTerms } from '@/data/medicalTerms';
import { saveProgress, getTermProgress } from '@/utils/storage';
import { toast } from 'sonner';
import TermCard from '@/components/TermCard';
import { HamburgerMenu } from '@/components/HamburgerMenu';

export const Study = () => {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState(categoryId || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [terms, setTerms] = useState([]);
  const [expandedTerm, setExpandedTerm] = useState(null);

  useEffect(() => {
    if (searchQuery) {
      setTerms(searchTerms(searchQuery));
    } else if (selectedCategory === 'all') {
      setTerms(getAllTerms());
    } else {
      setTerms(getTermsByCategory(selectedCategory));
    }
  }, [selectedCategory, searchQuery]);

  const handleMarkAsLearned = (termId) => {
    const progress = getTermProgress(termId);
    const newStatus = !progress.learned;
    saveProgress(termId, newStatus);
    toast.success(newStatus ? 'Terim öğrenildi olarak işaretlendi!' : 'Öğrenildi işareti kaldırıldı');
    setTerms([...terms]); // Force re-render
  };

  return (
    <div className="min-h-screen bg-muted/30 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Tıbbi Terimler</h1>
          <p className="text-lg text-muted-foreground">
            {selectedCategory === 'all'
              ? 'Tüm terimleri incele, öğren ve öğrendiklerini işaretle'
              : `${categories.find(c => c.id === selectedCategory)?.name || 'Kategori'} terimlerini inceliyorsunuz`
            }
          </p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Terim ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Hamburger Menu */}
        <HamburgerMenu
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        {/* Terms List */}
        {terms.length === 0 ? (
          <Card className="p-12 text-center">
            <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Terim bulunamadı</h3>
            <p className="text-muted-foreground">Arama kriterlerinizi değiştirmeyi deneyin</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {terms.map((term) => {
              const progress = getTermProgress(term.id);
              const category = categories.find(c => c.id === term.category);

              // Clean data: Remove "TR:" and "EN:" prefixes if present
              const cleanTurkish = term.turkish?.replace(/^TR:\s*/i, '').trim();
              const cleanEnglish = term.english?.replace(/^EN:\s*/i, '').trim();

              return (
                <TermCard
                  key={term.id}
                  id={term.id}
                  title={term.term}
                  turkish={cleanTurkish}
                  english={cleanEnglish}
                  category={category?.name || 'Genel'}
                  description={term.definition}
                  isLearned={progress.learned}
                  onView={(termId) => {
                    setExpandedTerm(expandedTerm === termId ? null : termId);
                    toast.info('Detay görünümü yakında eklenecek!');
                  }}
                  onToggleLearned={handleMarkAsLearned}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
