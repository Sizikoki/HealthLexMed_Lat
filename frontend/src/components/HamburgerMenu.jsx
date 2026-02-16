import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HamburgerMenu = ({ selectedCategory, onCategoryChange }) => {
    const [isOpen, setIsOpen] = useState(false);

    const menuCategories = [
        { id: 'all', label: 'Tümü', color: 'muted' },
        { id: 'directional', label: 'Anatomik Yön Terimleri', color: 'accent' },
        { id: 'movement', label: 'Temel Hareket Terimleri', color: 'primary' },
        { id: 'regional', label: 'Bölgesel Hareket Terimleri', color: 'secondary' }
    ];

    const handleCategoryClick = (categoryId) => {
        onCategoryChange(categoryId);
        setIsOpen(false);
    };

    return (
        <>
            {/* Hamburger Button - Top Left */}
            <Button
                variant="outline"
                size="icon"
                onClick={() => setIsOpen(true)}
                className="fixed top-20 left-4 z-40 shadow-lg hover:shadow-xl transition-all bg-card"
                aria-label="Menüyü Aç"
            >
                <Menu className="w-5 h-5" />
            </Button>

            {/* Backdrop Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                    onClick={() => setIsOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar Menu */}
            <div
                className={`fixed top-0 left-0 h-full w-80 bg-card border-r border-border shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {/* Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <h2 className="text-xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        Kategoriler
                    </h2>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="hover:bg-muted"
                        aria-label="Menüyü Kapat"
                    >
                        <X className="w-5 h-5" />
                    </Button>
                </div>

                {/* Menu Items */}
                <nav className="p-4 space-y-2">
                    {menuCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => handleCategoryClick(category.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all ${selectedCategory === category.id
                                ? 'bg-primary text-primary-foreground shadow-md'
                                : 'text-foreground hover:bg-muted hover:shadow-sm'
                                }`}
                        >
                            <div className="flex items-center space-x-3">
                                <div
                                    className={`w-1 h-8 rounded-full ${category.color === 'primary' ? 'bg-primary' :
                                        category.color === 'secondary' ? 'bg-secondary' :
                                            category.color === 'accent' ? 'bg-accent' :
                                                category.color === 'success' ? 'bg-success' :
                                                    category.color === 'destructive' ? 'bg-destructive' :
                                                        'bg-muted-foreground'
                                        }`}
                                />
                                <span>{category.label}</span>
                            </div>
                        </button>
                    ))}
                </nav>

                {/* Menu Footer */}
                <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-border bg-muted/30">
                    <p className="text-sm text-muted-foreground text-center">
                        Kategori seçerek terimleri filtreleyin
                    </p>
                </div>
            </div>
        </>
    );
};
