import { Calendar } from "primereact/calendar";
import { Editor } from "primereact/editor";
import { Knob } from "primereact/knob";
import { useState } from "react";
import Occardian from "~/components/Occordinan";
import OrgsChart from "~/components/OrgChart";
import ToolBar from "~/components/ToolBar";

export function Welcome() {
  const [date, setDate] = useState<Date | null>(null);
  const [text, setText] = useState('');
  const [value, setValue] = useState(0);
  return (
    <main className="flex items-center justify-center pt-16 pb-4 gap-3 flex-col bg-blue-400">
       <Calendar value={date} onChange={(e) => setDate(e.value ?? null)} />
       <Editor value={text} onTextChange={(e) => setText(e.htmlValue ?? '')} style={{ height: '320px' }} />
        <Knob value={value} onChange={(e) => setValue(e.value)} />
          <OrgsChart/>
          <div className="max-w-[700px]">
          <Occardian />
          </div>
          <ToolBar />
      
    </main>
  );
}


