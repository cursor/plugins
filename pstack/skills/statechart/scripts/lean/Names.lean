import Lean

open Lean

def main (args : List String) : IO UInt32 := do
  let [mod] := args
    | IO.eprintln "usage: lake env lean --run Names.lean <module>"; return 2
  initSearchPath (← findSysroot)
  let (data, _) ← readModuleData (← findOLean mod.toName)
  for ci in data.constants do
    if ci matches .thmInfo _ && !(privateToUserName ci.name).isInternalDetail then
      IO.println ci.name.toString
  return 0
