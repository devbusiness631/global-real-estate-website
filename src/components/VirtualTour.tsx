import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Move,
  ArrowLeft,
  ArrowRight,
  Eye,
  Camera,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface VirtualTourProps {
  propertyId: string;
  propertyTitle: string;
  tourImages: string[];
  hasVirtualTour?: boolean;
  tourUrl?: string;
}

const VirtualTour = ({ 
  propertyId, 
  propertyTitle, 
  tourImages, 
  hasVirtualTour = true,
  tourUrl 
}: VirtualTourProps) => {
  const [open, setOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewMode, setViewMode] = useState<'gallery' | 'virtual' | '360'>('gallery');
  const { toast } = useToast();

  // Mock virtual tour data
  const virtualTourData = {
    rooms: [
      {
        id: 'living-room',
        name: 'Living Room',
        images: tourImages,
        hotspots: [
          { x: 30, y: 40, label: 'Kitchen View', room: 'kitchen' },
          { x: 70, y: 60, label: 'Balcony', room: 'balcony' },
          { x: 50, y: 80, label: 'Bedroom', room: 'bedroom' }
        ]
      },
      {
        id: 'kitchen',
        name: 'Kitchen',
        images: tourImages,
        hotspots: [
          { x: 40, y: 30, label: 'Living Room', room: 'living-room' },
          { x: 80, y: 50, label: 'Dining Area', room: 'dining' }
        ]
      },
      {
        id: 'bedroom',
        name: 'Master Bedroom',
        images: tourImages,
        hotspots: [
          { x: 20, y: 70, label: 'Living Room', room: 'living-room' },
          { x: 60, y: 40, label: 'Bathroom', room: 'bathroom' }
        ]
      },
      {
        id: 'bathroom',
        name: 'Bathroom',
        images: tourImages,
        hotspots: [
          { x: 30, y: 50, label: 'Bedroom', room: 'bedroom' }
        ]
      }
    ],
    currentRoom: 'living-room'
  };

  const [currentRoom, setCurrentRoom] = useState(virtualTourData.currentRoom);

  const handleImageChange = (index: number) => {
    setCurrentImageIndex(index);
  };

  const handleRoomChange = (roomId: string) => {
    setCurrentRoom(roomId);
    toast({
      title: "Room Changed",
      description: `Now viewing ${virtualTourData.rooms.find(r => r.id === roomId)?.name}`,
    });
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    toast({
      title: isPlaying ? "Tour Paused" : "Tour Started",
      description: `Virtual tour ${isPlaying ? 'paused' : 'started'}`,
    });
  };

  const handleMuteToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      toast({
        title: "Fullscreen Mode",
        description: "Press ESC to exit fullscreen",
      });
    }
  };

  const handleZoomIn = () => {
    toast({
      title: "Zoom In",
      description: "Zooming in on the view",
    });
  };

  const handleZoomOut = () => {
    toast({
      title: "Zoom Out",
      description: "Zooming out of the view",
    });
  };

  const handleReset = () => {
    setCurrentImageIndex(0);
    setCurrentRoom(virtualTourData.currentRoom);
    setViewMode('gallery');
    toast({
      title: "Tour Reset",
      description: "Virtual tour has been reset to the beginning",
    });
  };

  const currentRoomData = virtualTourData.rooms.find(room => room.id === currentRoom);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="lg" className="w-full">
          <Eye className="mr-2 h-4 w-4" />
          Virtual Tour
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[1000px] max-h-[90vh] overflow-hidden p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5" />
            Virtual Tour - {propertyTitle}
          </DialogTitle>
          <DialogDescription>
            Explore this property with our interactive virtual tour
          </DialogDescription>
        </DialogHeader>
        
        <div className="relative">
          {/* Main Tour Area */}
          <div className={`relative ${isFullscreen ? 'h-[80vh]' : 'h-[500px]'} bg-black`}>
            {/* Tour Controls */}
            <div className="absolute top-4 left-4 z-10 flex gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handlePlayPause}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleMuteToggle}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleFullscreen}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <Maximize className="h-4 w-4" />
              </Button>
            </div>

            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleZoomIn}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <ZoomIn className="h-4 w-4" />
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleZoomOut}
                className="bg-black/50 hover:bg-black/70 text-white border-white/20"
              >
                <ZoomOut className="h-4 w-4" />
              </Button>
            </div>

            {/* View Mode Tabs */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10">
              <div className="flex gap-2 bg-black/50 rounded-lg p-1">
                <Button
                  variant={viewMode === 'gallery' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('gallery')}
                  className="text-white"
                >
                  Gallery
                </Button>
                <Button
                  variant={viewMode === 'virtual' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('virtual')}
                  className="text-white"
                >
                  Virtual
                </Button>
                <Button
                  variant={viewMode === '360' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('360')}
                  className="text-white"
                >
                  360°
                </Button>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="w-full h-full flex items-center justify-center">
              {viewMode === 'gallery' && (
                <div className="relative w-full h-full">
                  <img
                    src={tourImages[currentImageIndex]}
                    alt={`${propertyTitle} - Image ${currentImageIndex + 1}`}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation Arrows */}
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentImageIndex(Math.max(0, currentImageIndex - 1))}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-white/20"
                    disabled={currentImageIndex === 0}
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setCurrentImageIndex(Math.min(tourImages.length - 1, currentImageIndex + 1))}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white border-white/20"
                    disabled={currentImageIndex === tourImages.length - 1}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded">
                    {currentImageIndex + 1} / {tourImages.length}
                  </div>
                </div>
              )}

              {viewMode === 'virtual' && currentRoomData && (
                <div className="relative w-full h-full">
                  <img
                    src={tourImages[0]}
                    alt={currentRoomData.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Hotspots */}
                  {currentRoomData.hotspots.map((hotspot, index) => (
                    <div
                      key={index}
                      className="absolute cursor-pointer group"
                      style={{
                        left: `${hotspot.x}%`,
                        top: `${hotspot.y}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      onClick={() => handleRoomChange(hotspot.room)}
                    >
                      <div className="w-4 h-4 bg-white rounded-full border-2 border-blue-500 animate-pulse group-hover:scale-125 transition-transform" />
                      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                        {hotspot.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {viewMode === '360' && (
                <div className="relative w-full h-full">
                  <img
                    src={tourImages[0]}
                    alt="360° View"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white bg-black/50 rounded-lg p-4">
                      <div className="w-16 h-16 border-4 border-white rounded-full animate-spin mx-auto mb-2" />
                      <p>360° Interactive View</p>
                      <p className="text-sm text-gray-300">Drag to rotate • Scroll to zoom</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Panel */}
          <div className="p-6 bg-background">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="sm" onClick={handleReset}>
                  <RotateCcw className="mr-2 h-4 w-4" />
                  Reset
                </Button>
                
                {viewMode === 'virtual' && (
                  <div className="flex gap-2">
                    {virtualTourData.rooms.map((room) => (
                      <Button
                        key={room.id}
                        variant={currentRoom === room.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleRoomChange(room.id)}
                      >
                        {room.name}
                      </Button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline">
                  {viewMode === 'gallery' ? 'Gallery Mode' : 
                   viewMode === 'virtual' ? 'Virtual Tour' : '360° View'}
                </Badge>
                {hasVirtualTour && (
                  <Badge className="bg-green-100 text-green-800">
                    Interactive
                  </Badge>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            {viewMode === 'gallery' && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {tourImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                      currentImageIndex === index ? 'border-primary' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Tour Information */}
            <div className="mt-4 text-sm text-muted-foreground">
              <p>
                {viewMode === 'gallery' && "Browse through high-quality property photos"}
                {viewMode === 'virtual' && "Click on hotspots to navigate between rooms"}
                {viewMode === '360' && "Interactive 360-degree view - drag to explore"}
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VirtualTour;
