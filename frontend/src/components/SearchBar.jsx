import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Search, X } from "lucide-react";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "./ui/select";

const SearchBar = ({ onSearch, onFilterChange }) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [category, setCategory] = useState("");
	const [difficulty, setDifficulty] = useState("");

	const handleSearch = (e) => {
		e.preventDefault();
		const filters = {};

		if (searchTerm.trim()) filters.search = searchTerm.trim();
		if (category && category.trim()) filters.category = category.trim();
		if (difficulty && difficulty.trim())
			filters.difficulty = difficulty.trim();

		onSearch(filters);
	};

	const handleClear = () => {
		setSearchTerm("");
		setCategory("");
		setDifficulty("");
		onSearch({});
	};

	return (
		<div className="bg-card/95 backdrop-blur p-6 rounded-xl shadow-2xl border border-border">
			<form onSubmit={handleSearch} className="space-y-4">
				<div className="flex gap-2">
					<div className="relative flex-1">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
						<Input
							type="text"
							placeholder="Search recipes by name, ingredients, or tags..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="pl-10 h-12 bg-background/50"
						/>
					</div>
					<Button type="submit" size="lg" className="px-8">
						Search
					</Button>
					{(searchTerm || category || difficulty) && (
						<Button
							type="button"
							variant="outline"
							size="lg"
							onClick={handleClear}
						>
							<X className="h-4 w-4" />
						</Button>
					)}
				</div>

				<div className="flex gap-4 flex-wrap">
					<Select value={category} onValueChange={setCategory}>
						<SelectTrigger className="w-[200px] bg-background/50">
							<SelectValue placeholder="All Categories" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Categories</SelectItem>
							<SelectItem value="Breakfast">Breakfast</SelectItem>
							<SelectItem value="Lunch">Lunch</SelectItem>
							<SelectItem value="Dinner">Dinner</SelectItem>
							<SelectItem value="Dessert">Dessert</SelectItem>
							<SelectItem value="Snack">Snack</SelectItem>
							<SelectItem value="Beverage">Beverage</SelectItem>
						</SelectContent>
					</Select>

					<Select value={difficulty} onValueChange={setDifficulty}>
						<SelectTrigger className="w-[200px] bg-background/50">
							<SelectValue placeholder="All Levels" />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">All Levels</SelectItem>
							<SelectItem value="Easy">Easy</SelectItem>
							<SelectItem value="Medium">Medium</SelectItem>
							<SelectItem value="Hard">Hard</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</form>
		</div>
	);
};

export default SearchBar;
