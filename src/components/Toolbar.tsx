import { ArrowUp, FolderOpen, FolderTree, Globe, Hash, ImagePlus, Info, LayoutDashboard, PanelLeft, Puzzle, RectangleHorizontal, RefreshCw, Rows3, Sparkles } from "lucide-react";
import { AppearanceMenu } from "@/components/AppearanceMenu";
import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import type { ImageFilter, Tag } from "@/lib/filter";
import type { ImageEntry } from "@/lib/api";
import { REVEAL_LABELS, type FolderSettings, type Reveal, type ViewMode } from "@/lib/settings";
import { cn, folderName } from "@/lib/utils";

/** A toggle that is on: dark on a light toolbar and light on a dark one, so its state is plain to see. */
const ON = "bg-foreground text-background hover:bg-foreground/85 hover:text-background";

interface ToolbarProps {
  folders: string[];
  /** Name of the favorites or series shown instead of the folders. */
  libraryTitle: string | null;
  /** Name the open folders were saved under, if any. */
  placeName: string | null;
  filter: ImageFilter;
  onFilterChange: (filter: ImageFilter) => void;
  tags: Tag[];
  /** Images in the folder or list before filtering, when a filter is on. */
  totalCount: number | null;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
  imageCount: number;
  rowHeight: number;
  onRowHeightChange: (value: number) => void;
  onOpenFolder: () => void;
  /** Picks pictures in a dialog that previews them, then opens their folder. */
  onOpenImages: () => void;
  onParent: (() => void) | null;
  onRefresh: () => void;
  /** Reading the folder in again; the button spins meanwhile. */
  refreshing: boolean;
  /** Shows a series saved from pinned images the way it was laid out, when it was saved with its look. */
  onShowPuzzle?: () => void;
  /** Opens "Publicera som webbsida" for the series or Favoriter shown. */
  onPublish?: () => void;
  includeSubfolders: boolean;
  onToggleSubfolders: () => void;
  settings: FolderSettings;
  onSettingsChange: (change: Partial<FolderSettings>) => void;
  askBeforeTrash: boolean;
  onAskBeforeTrashChange: (ask: boolean) => void;
  showAiMark: boolean;
  onShowAiMarkChange: (show: boolean) => void;
  /** The pictures shown, which a color theme can be taken from. */
  pictures: ImageEntry[];
  onShowShortcuts: () => void;
}

export const ROW_HEIGHT_MIN = 100;
export const ROW_HEIGHT_MAX = 420;

export function Toolbar({
  folders,
  libraryTitle,
  placeName,
  filter,
  onFilterChange,
  tags,
  totalCount,
  sidebarOpen,
  onToggleSidebar,
  imageCount,
  rowHeight,
  onRowHeightChange,
  onOpenFolder,
  onOpenImages,
  onParent,
  onRefresh,
  refreshing,
  onShowPuzzle,
  onPublish,
  includeSubfolders,
  onToggleSubfolders,
  settings,
  onSettingsChange,
  askBeforeTrash,
  onAskBeforeTrashChange,
  showAiMark,
  onShowAiMarkChange,
  pictures,
  onShowShortcuts,
}: ToolbarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background px-3">
      <Button
        variant="ghost"
        size="icon-sm"
        aria-pressed={sidebarOpen}
        onClick={onToggleSidebar}
        title={sidebarOpen ? "Dölj biblioteket" : "Visa biblioteket med favoriter och serier"}
        aria-label="Bibliotek"
      >
        <PanelLeft />
      </Button>
      <Button variant="outline" size="sm" onClick={onOpenFolder} title="Öppna en eller flera mappar (⌘O). Håll ⌘ för att markera flera.">
        <FolderOpen />
        Öppna mapp
      </Button>
      <Button
        variant="ghost"
        size="icon-sm"
        onClick={onOpenImages}
        title="Bläddra bland bilderna med förhandsvisning och öppna mappen för den du väljer (⇧⌘O)"
        aria-label="Välj bild"
      >
        <ImagePlus />
      </Button>
      {libraryTitle !== null ? (
        <div className="ml-1 min-w-0">
          <div className="truncate text-sm font-semibold">{libraryTitle}</div>
          <Count shown={imageCount} total={totalCount} />
        </div>
      ) : null}
      {libraryTitle !== null ? (
        <>
          {onShowPuzzle && (
            <Button
              variant="outline"
              size="sm"
              className="ml-2 shrink-0"
              onClick={onShowPuzzle}
              title="Visa serien i helskärm som den sparades"
            >
              <Puzzle />
              Visa som pussel
            </Button>
          )}
          {onPublish && (
            <Button
              variant="outline"
              size="sm"
              className="ml-2 shrink-0"
              onClick={onPublish}
              title="Gör en webbsida av bilderna och lägg den på ditt webbhotell"
            >
              <Globe />
              Publicera
            </Button>
          )}
        </>
      ) : folders.length > 0 && (
        <>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onParent ?? undefined}
            disabled={!onParent}
            title="Överordnad mapp (⌘↑)"
            aria-label="Överordnad mapp"
          >
            <ArrowUp />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={onRefresh}
            disabled={refreshing}
            title="Läs in igen (⌘R)"
            aria-label={refreshing ? "Läser in igen" : "Läs in igen"}
          >
            <RefreshCw className={cn(refreshing && "animate-spin")} />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-pressed={includeSubfolders}
            className={cn(includeSubfolders && ON)}
            onClick={onToggleSubfolders}
            title={includeSubfolders ? "Visar bilder i undermappar. Klicka för att bara visa mappen." : "Visa även bilder i undermappar"}
            aria-label="Visa bilder i undermappar"
          >
            <FolderTree />
          </Button>
          <div className="ml-1 min-w-0" title={folders.join("\n")}>
            <div className="truncate text-sm font-semibold">
              {placeName ?? (folders.length === 1 ? folderName(folders[0]) : `${folders.length} mappar`)}
            </div>
            <Count shown={imageCount} total={totalCount} />
          </div>
        </>
      )}
      <div className="flex-1" />
      {(folders.length > 0 || libraryTitle !== null) && (
        <>
          <FilterBar filter={filter} onChange={onFilterChange} tags={tags} />
          <div className="mx-1 h-6 w-px bg-border" aria-hidden />
          <div role="radiogroup" aria-label="Visning" className="flex items-center rounded-md bg-muted p-0.5">
            <ModeButton
              mode="flow"
              current={settings.viewMode}
              onSelect={(viewMode) => onSettingsChange({ viewMode })}
              label="Flöde"
              title="Kontinuerligt flöde"
              icon={<Rows3 />}
            />
            <ModeButton
              mode="pages"
              current={settings.viewMode}
              onSelect={(viewMode) => onSettingsChange({ viewMode })}
              label="Sidor"
              title="Sidor som fyller fönstret"
              icon={<RectangleHorizontal />}
            />
          </div>
          {settings.viewMode === "pages" && (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-pressed={settings.showPageNumbers}
              className={cn(settings.showPageNumbers && ON)}
              onClick={() => onSettingsChange({ showPageNumbers: !settings.showPageNumbers })}
              title={settings.showPageNumbers ? "Dölj sidnummer" : "Visa sidnummer"}
              aria-label="Sidnummer"
            >
              <Hash />
            </Button>
          )}
          <label className="relative flex items-center" title="Effekt när bilder visas">
            <Sparkles className="pointer-events-none absolute left-2.5 z-10 size-4 text-muted-foreground" aria-hidden />
            <span className="sr-only">Effekt när bilder visas</span>
            <NativeSelect
              value={settings.reveal}
              onChange={(e) => onSettingsChange({ reveal: e.target.value as Reveal })}
              className="h-8 rounded-md border bg-background pl-8 text-sm hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {(Object.keys(REVEAL_LABELS) as Reveal[]).map((r) => (
                <option key={r} value={r}>
                  {REVEAL_LABELS[r]}
                </option>
              ))}
            </NativeSelect>
          </label>
          <AppearanceMenu
            settings={settings}
            onChange={onSettingsChange}
            askBeforeTrash={askBeforeTrash}
            onAskBeforeTrashChange={onAskBeforeTrashChange}
            showAiMark={showAiMark}
            onShowAiMarkChange={onShowAiMarkChange}
            pictures={pictures}
          />
          <div className="mx-1 h-6 w-px bg-border" aria-hidden />
        </>
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        className={cn("shrink-0", settings.mixSizes ? ON : "text-muted-foreground")}
        onClick={() => onSettingsChange({ mixSizes: !settings.mixSizes })}
        aria-pressed={!!settings.mixSizes}
        title={
          settings.mixSizes
            ? "Blandade storlekar är på: bilderna får slumpvis stor, mellan eller liten storlek. Klicka för lika stora."
            : "Blanda storlekar: ge bilderna slumpvis stor, mellan eller liten storlek"
        }
        aria-label="Blanda storlekar"
      >
        <LayoutDashboard />
      </Button>
      <label className="flex items-center gap-2 text-muted-foreground" title="Storlek på förhandsvisningar">
        <span className="sr-only">Storlek på förhandsvisningar</span>
        <input
          type="range"
          min={ROW_HEIGHT_MIN}
          max={ROW_HEIGHT_MAX}
          step={10}
          value={rowHeight}
          onChange={(e) => onRowHeightChange(Number(e.target.value))}
          className="size-slider w-36"
        />
      </label>
      <Button variant="ghost" size="icon-sm" onClick={onShowShortcuts} title="Kortkommandon (?)" aria-label="Kortkommandon">
        <Info />
      </Button>
    </header>
  );
}

function Count({ shown, total }: { shown: number; total: number | null }) {
  return (
    <div className="text-xs whitespace-nowrap text-muted-foreground">
      {total !== null ? `${shown} av ${total} ${total === 1 ? "bild" : "bilder"}` : `${shown} ${shown === 1 ? "bild" : "bilder"}`}
    </div>
  );
}

interface ModeButtonProps {
  mode: ViewMode;
  current: ViewMode;
  onSelect: (mode: ViewMode) => void;
  label: string;
  title: string;
  icon: React.ReactNode;
}

function ModeButton({ mode, current, onSelect, label, title, icon }: ModeButtonProps) {
  const active = mode === current;
  return (
    <button
      role="radio"
      aria-checked={active}
      onClick={() => onSelect(mode)}
      title={title}
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-sm px-2.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4",
        active ? "bg-background shadow-sm" : "text-muted-foreground hover:text-foreground",
      )}
    >
      {icon}
      {label}
    </button>
  );
}
