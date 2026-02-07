import Navbar from "@/components/Navbar";
import SavedSearches from "@/components/SavedSearches";

const SavedSearchesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <SavedSearches />
      </div>
    </div>
  );
};

export default SavedSearchesPage;
