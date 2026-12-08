// Dota 7013 removed the Overview tab from the Arcade tab strip. The game rebuilds that strip and drops
// foreign children, so the tab sits beside it (see xml.json). This script shows the tab while the Arcade
// section is open and keeps it and the native tabs from being checked together.
(function () {
  const background = $("#TopBarBackground");
  const content = $("#TopBarSecondaryContent");
  const strip = $("#TopBarSecondaryTabs");
  const tab = $("#ArcadeOverviewTab");
  let wasChecked = false;

  (function poll() {
    content.SetHasClass("ArcadeOverviewShown", background.BHasClass("TopBarMods"));

    const picked = strip.FindChildrenWithClassTraverse("SecondaryTabButton").filter((button) => button.checked);
    if (tab.checked && picked.length) {
      // Both are checked: the one that was not checked on the previous tick was picked last.
      if (wasChecked) tab.checked = false;
      else picked.forEach((button) => (button.checked = false));
    }
    wasChecked = tab.checked;

    $.Schedule(0.25, poll);
  })();
})();
